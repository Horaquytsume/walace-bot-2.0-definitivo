from dataclasses import replace

import pytest
from fastapi.testclient import TestClient

from app import main
from app.memory import SQLiteMemoryStore


@pytest.fixture

def secured_client(tmp_path, monkeypatch):
    secret = "test-only-memory-key-" + ("x" * 32)
    store = SQLiteMemoryStore(tmp_path / "memory.sqlite3")
    monkeypatch.setattr(main, "settings", replace(main.settings, memory_api_key=secret))
    monkeypatch.setattr(main, "memory_store", store)
    return TestClient(main.app), secret, store


def test_memory_routes_fail_closed_when_secret_is_missing(monkeypatch):
    secret = ""
    monkeypatch.setattr(main, "settings", replace(main.settings, memory_api_key=secret))
    client = TestClient(main.app)

    for response in (
        client.get("/api/tutor/memory/student-1"),
        client.delete("/api/tutor/memory/student-1"),
        client.post(
            "/api/tutor/chat",
            json={"student_id": "student-1", "message": "hello"},
        ),
    ):
        assert response.status_code == 503
        assert "MEMORY_API_KEY" not in response.text
        if secret:
            assert secret not in response.text


def test_missing_or_wrong_token_cannot_read_or_delete_memory(secured_client):
    client, secret, store = secured_client
    store.init_db()
    store.save_turn("student-1", "private prompt", "private reply")

    missing = client.get("/api/tutor/memory/student-1")
    wrong = client.get(
        "/api/tutor/memory/student-1",
        headers={"X-Memory-Token": "not-the-secret"},
    )
    delete = client.delete(
        "/api/tutor/memory/student-1",
        headers={"X-Memory-Token": "not-the-secret"},
    )

    assert missing.status_code == 401
    assert wrong.status_code == 401
    assert delete.status_code == 401
    assert secret not in missing.text + wrong.text + delete.text
    assert store.get_context("student-1")["history"] == [
        {"role": "user", "content": "private prompt"},
        {"role": "assistant", "content": "private reply"},
    ]


def test_non_ascii_token_is_rejected_without_server_error(secured_client):
    client, _secret, _store = secured_client
    response = client.get(
        "/api/tutor/memory/student-1",
        headers={"X-Memory-Token": b"chave-inv\xe1lida-" + (b"x" * 32)},
    )
    assert response.status_code == 401


def test_valid_token_preserves_read_and_delete_contract(secured_client):
    client, secret, store = secured_client
    store.init_db()
    store.save_turn("student-1", "hello", "hi")
    headers = {"X-Memory-Token": secret}

    read = client.get("/api/tutor/memory/student-1", headers=headers)
    deleted = client.delete("/api/tutor/memory/student-1", headers=headers)
    after_delete = client.get("/api/tutor/memory/student-1", headers=headers)

    assert read.status_code == 200
    assert [turn["content"] for turn in read.json()["history"]] == ["hello", "hi"]
    assert deleted.status_code == 200
    assert deleted.json() == {"status": "cleared"}
    assert after_delete.status_code == 200
    assert after_delete.json()["history"] == []
    assert secret not in read.text + deleted.text + after_delete.text


def test_student_path_is_constrained_even_with_valid_token(secured_client):
    client, secret, _store = secured_client
    response = client.get(
        "/api/tutor/memory/bad%2Fstudent",
        headers={"X-Memory-Token": secret},
    )
    assert response.status_code in {404, 422}
