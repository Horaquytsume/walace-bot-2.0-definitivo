from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Any

from .schemas import PronunciationError, RecurringErrorItem, StudentLevel


class SQLiteMemoryStore:
    def __init__(self, db_path: str | Path) -> None:
        self.db_path = str(db_path)

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        return conn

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
                CREATE INDEX IF NOT EXISTS idx_messages_student ON messages(student_id, id DESC);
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
            conn.execute("DELETE FROM students WHERE student_id = ?", (student_id,))
          
