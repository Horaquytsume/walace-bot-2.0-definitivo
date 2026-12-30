from __future__ import annotations

import hmac

from fastapi import (
    APIRouter,
    Depends,
    FastAPI,
    Header,
    HTTPException,
    Path as FastAPIPath,
)
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .gemini_service import GeminiTutorService
from .memory import SQLiteMemoryStore
from .schemas import ChatRequest, ChatResponse, DailyMissionResponse

memory_store = SQLiteMemoryStore(settings.sqlite_path)
tutor_service = GeminiTutorService(settings)
def require_memory_auth(x_memory_token: str | None = Header(default=None, alias="X-Memory-Token")) -> None:
    """Keep every endpoint that reads or mutates tutor memory behind a server secret."""
    expected = settings.memory_api_key
    if len(expected) < 32:
        raise HTTPException(status_code=503, detail="Memória indisponível: autenticação não configurada.")
    if not x_memory_token or not hmac.compare_digest(
        x_memory_token.encode("utf-8"), expected.encode("utf-8")
    ):
        raise HTTPException(status_code=401, detail="Autenticação necessária.")


tutor_router = APIRouter(
    prefix="/api/tutor",
    tags=["tutor"],
    dependencies=[Depends(require_memory_auth)],
)


def init_tutor_db() -> None:
    memory_store.init_db()


@tutor_router.post("/chat", response_model=ChatResponse)
def tutor_chat(payload: ChatRequest) -> ChatResponse:
    init_tutor_db()
    if payload.level:
        memory_store.update_level(payload.student_id, payload.level)

    ctx = memory_store.get_context(payload.student_id, limit=settings.max_history_turns)
    profile = memory_store.get_adaptive_profile(payload.student_id)
    try:
        structured = tutor_service.evaluate_and_reply(
            message=payload.message,
            level=ctx["level"],
            history=ctx["history"],
            recurring_errors=ctx["recurring_errors"],
            adaptive_profile=profile,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Falha ao processar resposta do Gemini.") from exc

    memory_store.update_level(payload.student_id, structured.detected_level)
    memory_store.record_score(payload.student_id, structured.pronunciation_score)
    memory_store.record_errors(payload.student_id, structured.errors)

    suggested_card: dict | None = None
    if structured.suggested_flashcard is not None:
        suggested_card = structured.suggested_flashcard.model_dump()
        memory_store.save_custom_flashcard(payload.student_id, suggested_card)

    if structured.detected_topic:
        memory_store.save_student_topic(payload.student_id, structured.detected_topic)

    history_count = memory_store.save_turn(
        payload.student_id, payload.message, structured.reply_en
    )
    updated_ctx = memory_store.get_context(payload.student_id, limit=settings.max_history_turns)
    updated_profile = memory_store.get_adaptive_profile(payload.student_id)

    return ChatResponse(
        reply_en=structured.reply_en,
        reply_pt=structured.reply_pt,
        corrected_sentence=structured.corrected_sentence,
        pronunciation_score=structured.pronunciation_score,
        phonetic_feedback_pt=structured.phonetic_feedback_pt,
        errors=structured.errors,
        student_level=updated_ctx["level"],
        recurring_errors=updated_ctx["recurring_errors"],
        history_count=history_count,
        native_version_en=structured.native_version_en,
        formal_version_en=structured.formal_version_en,
        portuglish_alert=structured.portuglish_alert,
        suggested_flashcard=suggested_card,
        recommended_rate=updated_profile["recommended_rate"],
        cefr_level=updated_profile["cefr_level"],
        detected_topic=structured.detected_topic,
    )


@tutor_router.get("/mission/{student_id}", response_model=DailyMissionResponse)
def get_tutor_mission(
    student_id: str = FastAPIPath(..., min_length=3, max_length=64, pattern=r"^[A-Za-z0-9_-]+$")
) -> DailyMissionResponse:
    init_tutor_db()
    profile = memory_store.get_adaptive_profile(student_id)
    return tutor_service.generate_daily_mission(profile)


@tutor_router.get("/flashcards/{student_id}")
def get_tutor_flashcards(
    student_id: str = FastAPIPath(..., min_length=3, max_length=64, pattern=r"^[A-Za-z0-9_-]+$"),
    limit: int = 30,
) -> list[dict]:
    init_tutor_db()
    return memory_store.get_custom_flashcards(student_id, limit=limit)


@tutor_router.get("/memory/{student_id}")
def get_tutor_memory(
    student_id: str = FastAPIPath(..., min_length=3, max_length=64, pattern=r"^[A-Za-z0-9_-]+$")
) -> dict:
    init_tutor_db()
    return memory_store.get_context(student_id, limit=settings.max_history_turns)


@tutor_router.delete("/memory/{student_id}")
def delete_tutor_memory(
    student_id: str = FastAPIPath(..., min_length=3, max_length=64, pattern=r"^[A-Za-z0-9_-]+$")
) -> dict[str, str]:
    init_tutor_db()
    memory_store.reset_student(student_id)
    return {"status": "cleared"}


app = FastAPI(title="Walace Voice Tutor API", docs_url=None, redoc_url=None, openapi_url=None)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-Memory-Token"],
)
app.include_router(tutor_router)
