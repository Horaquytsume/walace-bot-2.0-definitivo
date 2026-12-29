from __future__ import annotations
from contextlib import contextmanager
import sqlite3
from pathlib import Path
from typing import Any

from .schemas import PronunciationError, RecurringErrorItem, StudentLevel


class SQLiteMemoryStore:
    def __init__(self, db_path: str | Path) -> None:
        self.db_path = str(db_path)

    @contextmanager
    def _connect(self):
        conn = sqlite3.connect(self.db_path, timeout=10.0, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute("PRAGMA busy_timeout=5000;")
        try:
            with conn:
                yield conn
        finally:
            conn.close()

    def init_db(self) -> None:
        with self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS students (
                    student_id TEXT PRIMARY KEY,
                    level TEXT NOT NULL DEFAULT 'iniciante',
                    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                CREATE TABLE IF NOT EXISTS messages (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id TEXT NOT NULL,
                    role TEXT NOT NULL,
                    content TEXT NOT NULL,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                CREATE TABLE IF NOT EXISTS pronunciation_errors (
                    student_id TEXT NOT NULL,
                    word TEXT NOT NULL,
                    issue TEXT NOT NULL,
                    tip_pt TEXT NOT NULL,
                    occurrences INTEGER NOT NULL DEFAULT 1,
                    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY (student_id, word)
                );
                CREATE TABLE IF NOT EXISTS pronunciation_scores (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id TEXT NOT NULL,
                    score INTEGER NOT NULL,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                CREATE TABLE IF NOT EXISTS custom_flashcards (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id TEXT NOT NULL,
                    en TEXT NOT NULL,
                    pt TEXT NOT NULL,
                    ipa TEXT NOT NULL DEFAULT '',
                    example TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                CREATE TABLE IF NOT EXISTS student_topics (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id TEXT NOT NULL,
                    topic TEXT NOT NULL,
                    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                CREATE INDEX IF NOT EXISTS idx_messages_student ON messages(student_id, id DESC);
                CREATE INDEX IF NOT EXISTS idx_scores_student ON pronunciation_scores(student_id, id DESC);
                CREATE INDEX IF NOT EXISTS idx_flashcards_student ON custom_flashcards(student_id, id DESC);
                CREATE INDEX IF NOT EXISTS idx_topics_student ON student_topics(student_id, id DESC);
                """
            )

    def ensure_student(self, student_id: str, level: StudentLevel | None = None) -> StudentLevel:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT level FROM students WHERE student_id = ?", (student_id,)
            ).fetchone()
            if row is None:
                lvl: StudentLevel = level or "iniciante"
                conn.execute(
                    "INSERT INTO students (student_id, level) VALUES (?, ?)",
                    (student_id, lvl),
                )
                return lvl
            return row["level"]

    def update_level(self, student_id: str, level: StudentLevel) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO students (student_id, level, updated_at)
                VALUES (?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(student_id) DO UPDATE SET
                    level = excluded.level,
                    updated_at = CURRENT_TIMESTAMP
                """,
                (student_id, level),
            )

    def save_turn(self, student_id: str, user_msg: str, assistant_reply_en: str) -> int:
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO messages (student_id, role, content) VALUES (?, 'user', ?)",
                (student_id, user_msg),
            )
            conn.execute(
                "INSERT INTO messages (student_id, role, content) VALUES (?, 'assistant', ?)",
                (student_id, assistant_reply_en),
            )
            count_row = conn.execute(
                "SELECT COUNT(*) AS total FROM messages WHERE student_id = ?",
                (student_id,),
            ).fetchone()
            return int(count_row["total"]) if count_row else 0

    def record_score(self, student_id: str, score: int) -> None:
        bounded = max(0, min(100, int(score)))
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO pronunciation_scores (student_id, score) VALUES (?, ?)",
                (student_id, bounded),
            )

    def record_errors(self, student_id: str, errors: list[PronunciationError]) -> None:
        if not errors:
            return
        with self._connect() as conn:
            for err in errors:
                word_norm = err.word.strip().lower()[:60]
                if not word_norm:
                    continue
                conn.execute(
                    """
                    INSERT INTO pronunciation_errors (student_id, word, issue, tip_pt, occurrences, updated_at)
                    VALUES (?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
                    ON CONFLICT(student_id, word) DO UPDATE SET
                        issue = excluded.issue,
                        tip_pt = excluded.tip_pt,
                        occurrences = pronunciation_errors.occurrences + 1,
                        updated_at = CURRENT_TIMESTAMP
                    """,
                    (student_id, word_norm, err.issue[:240], err.tip_pt[:300]),
                )

    def save_custom_flashcard(self, student_id: str, card: dict[str, Any]) -> None:
        en = str(card.get("en") or "").strip()[:160]
        pt = str(card.get("pt") or "").strip()[:200]
        if not en or not pt:
            return
        ipa = str(card.get("ipa") or "").strip()[:120]
        example = str(card.get("example") or "").strip()[:300]
        with self._connect() as conn:
            existing = conn.execute(
                "SELECT id FROM custom_flashcards WHERE student_id = ? AND LOWER(en) = LOWER(?)",
                (student_id, en),
            ).fetchone()
            if existing is None:
                conn.execute(
                    """
                    INSERT INTO custom_flashcards (student_id, en, pt, ipa, example)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (student_id, en, pt, ipa, example),
                )

    def get_custom_flashcards(self, student_id: str, limit: int = 30) -> list[dict[str, Any]]:
        safe_limit = max(1, min(100, int(limit)))
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT id, student_id, en, pt, ipa, example, created_at
                FROM custom_flashcards
                WHERE student_id = ?
                ORDER BY id DESC
                LIMIT ?
                """,
                (student_id, safe_limit),
            ).fetchall()
        return [
            {
                "id": int(r["id"]),
                "student_id": r["student_id"],
                "en": r["en"],
                "pt": r["pt"],
                "ipa": r["ipa"],
                "example": r["example"],
                "created_at": r["created_at"],
            }
            for r in rows
        ]

    def save_student_topic(self, student_id: str, topic: str) -> None:
        clean_topic = (topic or "").strip()[:120]
        if not clean_topic:
            return
        with self._connect() as conn:
            existing = conn.execute(
                "SELECT id FROM student_topics WHERE student_id = ? AND LOWER(topic) = LOWER(?)",
                (student_id, clean_topic),
            ).fetchone()
            if existing is None:
                conn.execute(
                    "INSERT INTO student_topics (student_id, topic) VALUES (?, ?)",
                    (student_id, clean_topic),
                )
            else:
                conn.execute(
                    "UPDATE student_topics SET updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                    (existing["id"],),
                )

    def get_adaptive_profile(self, student_id: str) -> dict[str, Any]:
        level = self.ensure_student(student_id)
        with self._connect() as conn:
            score_rows = conn.execute(
                """
                SELECT score FROM pronunciation_scores
                WHERE student_id = ?
                ORDER BY id DESC
                LIMIT 5
                """,
                (student_id,),
            ).fetchall()
            err_rows = conn.execute(
                """
                SELECT word, issue, tip_pt, occurrences
                FROM pronunciation_errors
                WHERE student_id = ?
                ORDER BY occurrences DESC, updated_at DESC
                LIMIT 10
                """,
                (student_id,),
            ).fetchall()
            topic_rows = conn.execute(
                """
                SELECT topic FROM student_topics
                WHERE student_id = ?
                ORDER BY updated_at DESC, id DESC
                LIMIT 5
                """,
                (student_id,),
            ).fetchall()
            flashcard_count_row = conn.execute(
                "SELECT COUNT(*) AS total FROM custom_flashcards WHERE student_id = ?",
                (student_id,),
            ).fetchone()

        scores = [int(r["score"]) for r in score_rows]
        if scores:
            avg_score = round(sum(scores) / len(scores), 1)
            if avg_score >= 85:
                cefr_level = "B2"
                recommended_rate = 1.0
            elif avg_score >= 70:
                cefr_level = "B1"
                recommended_rate = 0.95
            elif avg_score >= 55:
                cefr_level = "A2"
                recommended_rate = 0.85
            else:
                cefr_level = "A1"
                recommended_rate = 0.75
        else:
            avg_score = 0.0
            cefr_level = "A1"
            recommended_rate = 0.85

        recurring_errors = [
            {
                "word": r["word"],
                "issue": r["issue"],
                "tip_pt": r["tip_pt"],
                "count": int(r["occurrences"]),
            }
            for r in err_rows
        ]
        recent_topics = [r["topic"] for r in topic_rows]
        flashcards_count = int(flashcard_count_row["total"]) if flashcard_count_row else 0

        return {
            "student_id": student_id,
            "level": level,
            "cefr_level": cefr_level,
            "recommended_rate": recommended_rate,
            "avg_score": avg_score,
            "recent_scores": scores,
            "recurring_errors": recurring_errors,
            "recent_topics": recent_topics,
            "flashcards_count": flashcards_count,
        }

    def get_context(self, student_id: str, limit: int = 12) -> dict[str, Any]:
        level = self.ensure_student(student_id)
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT role, content FROM messages
                WHERE student_id = ?
                ORDER BY id DESC LIMIT ?
                """,
                (student_id, limit),
            ).fetchall()
            err_rows = conn.execute(
                """
                SELECT word, issue, tip_pt, occurrences
                FROM pronunciation_errors
                WHERE student_id = ?
                ORDER BY occurrences DESC, updated_at DESC
                LIMIT 10
                """,
                (student_id,),
            ).fetchall()

        history = [{"role": r["role"], "content": r["content"]} for r in reversed(rows)]
        recurring = [
            RecurringErrorItem(
                word=r["word"],
                issue=r["issue"],
                tip_pt=r["tip_pt"],
                count=int(r["occurrences"]),
            )
            for r in err_rows
        ]
        return {"level": level, "history": history, "recurring_errors": recurring}

    def reset_student(self, student_id: str) -> None:
        with self._connect() as conn:
            conn.execute("DELETE FROM messages WHERE student_id = ?", (student_id,))
            conn.execute("DELETE FROM pronunciation_errors WHERE student_id = ?", (student_id,))
            conn.execute("DELETE FROM pronunciation_scores WHERE student_id = ?", (student_id,))
            conn.execute("DELETE FROM custom_flashcards WHERE student_id = ?", (student_id,))
            conn.execute("DELETE FROM student_topics WHERE student_id = ?", (student_id,))
            conn.execute("DELETE FROM students WHERE student_id = ?", (student_id,))
