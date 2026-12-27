#!/usr/bin/env python3
"""Extrai imagens/áudios base64 do index.html para assets/ (WebP + MP3),
modulariza grandes blocos inline (<script> e <style> > 40 KB) em assets/js/ e assets/css/,
e injeta <link rel="preload"> seletivo para as artes críticas da primeira tela.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import io
import re
from pathlib import Path

DATA_URI_RE = re.compile(
    r"data:(image|audio)(?:\\/|/)([a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)"
)
INLINE_SCRIPT_RE = re.compile(
    r"(<script(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(</script>)", re.IGNORECASE
)
INLINE_STYLE_RE = re.compile(
    r"(<style[^>]*>)([\s\S]*?)(</style>)", re.IGNORECASE
)
PRELOAD_MARKER_START = "<!-- WALACE_PRELOAD_START -->"
PRELOAD_MARKER_END = "<!-- WALACE_PRELOAD_END -->"


def _find_critical_assets(html: str, extracted_imgs: list[str]) -> list[str]:
    critical: list[str] = []
    patterns = [
        r'class="[^"]*topbar-bg[^"]*"[^>]*src="(assets/img/[^"]+)"',
        r'src="(assets/img/[^"]+)"[^>]*class="[^"]*topbar-bg[^"]*"',
        r'class="[^"]*p-idle[^"]*"[^>]*src="(assets/img/[^"]+)"',
        r'src="(assets/img/[^"]+)"[^>]*class="[^"]*p-idle[^"]*"',
    ]
    for pat in patterns:
        for m in re.finditer(pat, html):
            href = m.group(1)
            if href not in critical:
                critical.append(href)
    if not critical:
        critical = extracted_imgs[:3]
    return critical[:4]


def _inject_preloads(html: str, hrefs: list[str]) -> str:
    if not hrefs or "</head>" not in html:
        return html
    html = re.sub(
        re.escape(PRELOAD_MARKER_START) + r".*?" + re.escape(PRELOAD_MARKER_END) + r"\n?",
        "",
        html,
        flags=re.DOTALL,
    )
    tags = [PRELOAD_MARKER_START]
    for href in hrefs:
        tags.append(f'<link rel="preload" as="image" href="{href}" fetchpriority="high">')
    tags.append(PRELOAD_MARKER_END)
    block = "\n".join(tags) + "\n"
    return html.replace("</head>", block + "</head>", 1)


def process_html(input_path: Path, out_dir: Path, apply_changes: bool) -> dict[str, int]:
    html = input_path.read_text(encoding="utf-8")
    orig_bytes = len(html.encode("utf-8"))
    stats = {
        "orig_bytes": orig_bytes,
        "new_bytes": orig_bytes,
        "images": 0,
        "audios": 0,
        "scripts": 0,
        "styles": 0,
        "preloads": 0,
    }
    seen: dict[str, str] = {}
    extracted_imgs: list[str] = []

    try:
        from PIL import Image  # type: ignore
        has_pil = True
    except ImportError:
        has_pil = False

    def replacer(match: re.Match[str]) -> str:
        kind, subtype, payload = match.group(1), match.group(2).lower(), match.group(3)
        try:
            raw = base64.b64decode(payload, validate=False)
        except Exception:
            return match.group(0)
        if len(raw) < 256:
            return match.group(0)

        digest = hashlib.sha256(raw).hexdigest()[:14]
        if digest in seen:
            return seen[digest]

        ext = "mp3" if subtype in ("mpeg", "mp3") else subtype.split("+")[0]
        target_bytes = raw
        if kind == "image" and has_pil and ext in ("png", "jpeg", "jpg"):
            try:
                buf = io.BytesIO()
                with Image.open(io.BytesIO(raw)) as img:
                    img.save(buf, format="WEBP", quality=86, method=6)
                webp_bytes = buf.getvalue()
                if len(webp_bytes) < len(raw):
                    target_bytes = webp_bytes
                    ext = "webp"
            except Exception:
                target_bytes = raw

        sub = "img" if kind == "image" else "audio"
        rel_path = f"{out_dir.name}/{sub}/{digest}.{ext}"
        seen[digest] = rel_path
        if kind == "image":
            stats["images"] += 1
            extracted_imgs.append(rel_path)
        else:
            stats["audios"] += 1

        if apply_changes:
            dest = out_dir / sub / f"{digest}.{ext}"
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(target_bytes)

        return rel_path

    new_html = DATA_URI_RE.sub(replacer, html)

    def extract_large_style(match: re.Match[str]) -> str:
        open_tag, body, _close_tag = match.group(1), match.group(2), match.group(3)
        if len(body.encode("utf-8")) < 40_000:
            return match.group(0)
        digest = hashlib.sha256(body.encode("utf-8")).hexdigest()[:12]
        rel_path = f"{out_dir.name}/css/app-{digest}.css"
        stats["styles"] += 1
        if apply_changes:
            dest = out_dir / "css" / f"app-{digest}.css"
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(body, encoding="utf-8")
        return f'<link rel="stylesheet" href="{rel_path}">'

    def extract_large_script(match: re.Match[str]) -> str:
        open_tag, body, _close_tag = match.group(1), match.group(2), match.group(3)
        if len(body.encode("utf-8")) < 40_000 or "walace-ai.config.js" in body:
            return match.group(0)
        digest = hashlib.sha256(body.encode("utf-8")).hexdigest()[:12]
        rel_path = f"{out_dir.name}/js/app-{digest}.js"
        stats["scripts"] += 1
        if apply_changes:
            dest = out_dir / "js" / f"app-{digest}.js"
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(body, encoding="utf-8")
        if 'type="module"' in open_tag.lower():
            return f'<script type="module" src="{rel_path}"></script>'
        return f'<script src="{rel_path}"></script>'

    new_html = INLINE_STYLE_RE.sub(extract_large_style, new_html)
    new_html = INLINE_SCRIPT_RE.sub(extract_large_script, new_html)

    critical = _find_critical_assets(new_html, extracted_imgs)
    if critical:
        new_html = _inject_preloads(new_html, critical)
        stats["preloads"] = len(critical)

    stats["new_bytes"] = len(new_html.encode("utf-8"))
    if apply_changes and new_html != html:
        input_path.write_text(new_html, encoding="utf-8")
    return stats


def main() -> None:
    parser = argparse.ArgumentParser(description="Modulariza assets, JS e CSS pesados do index.html")
    parser.add_argument("--input", default="index.html", type=Path)
    parser.add_argument("--out-dir", default="assets", type=Path)
    parser.add_argument("--apply", action="store_true", help="Escreve arquivos em disco")
    args = parser.parse_args()

    stats = process_html(args.input, args.out_dir, apply_changes=args.apply)
    mode = "APLICADO" if args.apply else "SIMULAÇÃO (dry-run)"
    print(
        f"[{mode}] index.html: {stats['orig_bytes']/1024:.1f} KB -> {stats['new_bytes']/1024:.1f} KB | "
        f"Imagens: {stats['images']} | Áudios: {stats['audios']} | "
        f"Scripts JS: {stats['scripts']} | Estilos CSS: {stats['styles']} | Preloads: {stats['preloads']}"
    )


if __name__ == "__main__":
    main()
