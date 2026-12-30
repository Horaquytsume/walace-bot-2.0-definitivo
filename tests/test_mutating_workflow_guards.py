"""Static safety checks for workflows that can modify the default branch.

These tests intentionally use only the standard library: they inspect the
trigger/guard structure without depending on a YAML package in CI.
"""
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
WORKFLOWS = ROOT / ".github" / "workflows"

MAIN_MUTATORS = {
    "add-musica-tres-porquinhos.yml": "add",
    "add-soundtrack.yml": "add",
    "alternar-faixa.yml": "patch",
    "apply-musicas.yml": "apply",
    "revert-musicas.yml": "apply",
}


def root_section(text: str, key: str) -> str:
    """Return a block of the simple, top-level workflow YAML format in use."""
    lines = text.splitlines()
    start = next((i for i, line in enumerate(lines) if line == f"{key}:"), None)
    if start is None:
        raise AssertionError(f"missing top-level {key}: block")
    end = next(
        (i for i in range(start + 1, len(lines))
         if lines[i] and not lines[i][0].isspace() and re.match(r"^[\w-]+:", lines[i])),
        len(lines),
    )
    return "\n".join(lines[start:end])


def nested_event(on_block: str, event: str) -> str:
    match = re.search(
        rf"(?ms)^  {re.escape(event)}:\n(.*?)(?=^  [\w-]+:|\Z)", on_block
    )
    return match.group(1) if match else ""


class MutatingWorkflowGuardTests(unittest.TestCase):
    def test_music_workflows_only_push_from_main_and_keep_manual_dispatch(self):
        for filename in MAIN_MUTATORS:
            with self.subTest(workflow=filename):
                text = (WORKFLOWS / filename).read_text(encoding="utf-8")
                on_block = root_section(text, "on")
                push = nested_event(on_block, "push")
                self.assertTrue(push, "expected an automatic push trigger")
                self.assertRegex(push, r"(?m)^    branches:\s*\n      - main\s*$")
                self.assertIn("  workflow_dispatch:", on_block)
                self.assertNotIn("  pull_request:", on_block)

    def test_music_mutators_are_guarded_and_write_permission_is_job_scoped(self):
        for filename, job_name in MAIN_MUTATORS.items():
            with self.subTest(workflow=filename):
                text = (WORKFLOWS / filename).read_text(encoding="utf-8")
                self.assertRegex(
                    text,
                    rf"(?m)^  {re.escape(job_name)}:\n"
                    r"    if: github\.ref == 'refs/heads/main'$",
                )
                self.assertRegex(text, r"(?m)^permissions:\n  contents: read$")
                self.assertRegex(
                    text,
                    rf"(?m)^  {re.escape(job_name)}:\n"
                    r"    if: github\.ref == 'refs/heads/main'\n"
                    r"    permissions:\n      contents: write$",
                )

    def test_manual_asset_patch_is_main_only(self):
        text = (WORKFLOWS / "modularizar-assets.yml").read_text(encoding="utf-8")
        on_block = root_section(text, "on")
        self.assertIn("  workflow_dispatch:", on_block)
        self.assertNotIn("  push:", on_block)
        self.assertNotIn("  pull_request:", on_block)
        self.assertRegex(
            text,
            r"(?m)^  modularizar:\n"
            r"    if: github\.ref == 'refs/heads/main'$",
        )
        self.assertRegex(text, r"(?m)^permissions:\n  contents: read$")
        self.assertRegex(text, r"(?m)^    permissions:\n      contents: write$")

    def test_ia_patch_is_confined_to_its_explicit_preparation_branch(self):
        text = (WORKFLOWS / "aplicar-patch-ia.yml").read_text(encoding="utf-8")
        self.assertIn('branches: ["preparo/gemini-seguro-20261226"]', text)
        self.assertNotIn("pull_request", text)
        self.assertNotIn("workflow_dispatch", text)


if __name__ == "__main__":
    unittest.main()
