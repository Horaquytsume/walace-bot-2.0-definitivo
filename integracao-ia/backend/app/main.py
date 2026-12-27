from __future__ import annotations

from fastapi import APIRouter, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .gemini_service import GeminiTutorService
from .memory import SQLiteMemoryStore
from .schemas import ChatRequest, ChatResponse

memory_store = SQLiteMemoryStore(settings.sqlite_path)
tutor_service = GeminiTutorService(settings)
tutor_router = APIRouter(prefix="/api/tutor", tags=["tutor"])


def init_tutor_db() -> None:
    memory_store.init_db()


@tutor_router.post("/chat", response_model=ChatResponse)
def tutor_chat(payload: ChatRequest) -> ChatResponse:
    init_tutor_db()
    if payload.level:
        memory_store.update_level(payload.student_id, payload.level)

    ctx = memory_store.get_context(payload.student_id, limit=settings.max_history_turns)
    try:
        structured = tutor_service.evaluate_and_reply(
            message=payload.message,
            level=ctx["level"],
            history=ctx["history"],
            recurring_errors=ctx["recurring_errors"],
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Falha ao processar resposta do Gemini.") from exc

    memory_store.update_level(payload.student_id, structured.detected_level)
    memory_store.record_errors(payload.student_id, structured.errors)
    history_count = memory_store.save_turn(
        payload.student_id, payload.message, structured.reply_en
    )
    updated_ctx = memory_store.get_context(payload.student_id, limit=settings.max_history_turns)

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
    )


@tutor_router.get("/memory/{student_id}")
def get_tutor_memory(student_id: str) -> dict:
    init_tutor_db()
    return memory_store.get_context(student_id, limit=settings.max_history_turns)


@tutor_router.delete("/memory/{student_id}")
def delete_tutor_memory(student_id: str) -> dict[str, str]:
    init_tutor_db()
    memory_store.reset_student(student_id)
    return {"status": "cleared"}


app = FastAPI(title="Walace Voice Tutor API", docs_url=None, redoc_url=None, openapi_url=None)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type"],
)
app.include_router(tutor_router)
