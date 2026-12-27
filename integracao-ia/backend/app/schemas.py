from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field

StudentLevel = Literal["iniciante", "intermediario", "avancado"]


class ChatRequest(BaseModel):
    student_id: str = Field(..., min_length=3, max_length=64, pattern=r"^[A-Za-z0-9_-]+$")
    message: str = Field(..., min_length=1, max_length=1500)
    level: StudentLevel | None = None


class PronunciationError(BaseModel):
    word: str = Field(..., description="Palavra em inglês com ponto de melhoria")
    issue: str = Field(..., description="Descrição curta do desvio de pronúncia ou gramática")
    tip_pt: str = Field(..., description="Dica prática em português para pronunciar corretamente")
    ipa_hint: str = Field(default="", description="Transcrição fonética opcional")


class GeminiStructuredReply(BaseModel):
    reply_en: str = Field(..., description="Resposta natural e encorajadora em inglês")
    reply_pt: str = Field(..., description="Tradução natural da resposta para português")
    corrected_sentence: str = Field(..., description="Versão corrigida da frase falada pelo aluno")
    pronunciation_score: int = Field(..., ge=0, le=100, description="Nota estimada de 0 a 100")
    phonetic_feedback_pt: str = Field(..., description="Explicação breve e prática em português")
    errors: list[PronunciationError] = Field(default_factory=list)
    detected_level: StudentLevel = Field(default="iniciante")


class RecurringErrorItem(BaseModel):
    word: str
    issue: str
    tip_pt: str
    count: int


class ChatResponse(BaseModel):
    reply_en: str
    reply_pt: str
    corrected_sentence: str
    pronunciation_score: int
    phonetic_feedback_pt: str
    errors: list[PronunciationError]
    student_level: StudentLevel
    recurring_errors: list[RecurringErrorItem]
    history_count: int
  
