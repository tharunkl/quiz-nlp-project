"""Pydantic Models for API Requests and Responses"""
from pydantic import BaseModel, Field
from typing import List, Optional


class QuizRequest(BaseModel):
    """Request model for quiz generation"""
    text: str = Field(..., description="Input text to generate quiz from", min_length=20)
    num_questions: int = Field(default=5, description="Number of questions to generate", ge=1, le=20)


class QuizOption(BaseModel):
    """Single option in a quiz question"""
    text: str
    is_correct: bool


class QuizQuestion(BaseModel):
    """Single quiz question"""
    question: str
    correct_answer: str
    options: List[str]
    correct_option_index: int
    difficulty: str = Field(default="medium", description="Difficulty level: easy, medium, or hard")


class QuizResponse(BaseModel):
    """Response model with generated quiz"""
    questions: List[QuizQuestion]
    total_questions: int
    message: str = "Quiz generated successfully"


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    version: str = "1.0.0"
