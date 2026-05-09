
print("UPLOAD ROUTE FILE LOADED")

"""Quiz generation routes"""

from fastapi import (
    APIRouter,
    HTTPException,
    status,
    UploadFile,
    File,
    Form
)

from app.models import (
    QuizRequest,
    QuizResponse,
    QuizQuestion
)

from app.nlp_engine import QuestionGenerator

from typing import Optional
import io


# =========================================================
# ROUTER SETUP
# =========================================================

router = APIRouter(
    prefix="/api/quiz",
    tags=["quiz"]
)

question_generator = QuestionGenerator()


# =========================================================
# OPTIONAL IMPORTS
# =========================================================

try:
    import docx
except ImportError:
    docx = None

try:
    import PyPDF2
except ImportError:
    PyPDF2 = None


# =========================================================
# FILE TEXT EXTRACTION
# =========================================================

def extract_text_from_file(
    file: UploadFile
) -> Optional[str]:

    filename = file.filename.lower()

    content = file.file.read()

    # TXT FILE
    if filename.endswith(".txt"):

        return content.decode(
            errors="ignore"
        )

    # PDF FILE
    elif filename.endswith(".pdf") and PyPDF2:

        reader = PyPDF2.PdfReader(
            io.BytesIO(content)
        )

        text = ""

        for page in reader.pages:

            extracted = page.extract_text()

            if extracted:

                text += extracted

        return text

    # DOCX FILE
    elif filename.endswith(".docx") and docx:

        document = docx.Document(
            io.BytesIO(content)
        )

        return "\n".join(
            [
                para.text
                for para in document.paragraphs
            ]
        )

    return None


# =========================================================
# GENERATE QUIZ FROM TEXT
# =========================================================

@router.post(
    "/generate",
    response_model=QuizResponse
)

async def generate_quiz(
    request: QuizRequest
):

    try:

        if not request.text.strip():

            raise HTTPException(
                status_code=400,
                detail="Text cannot be empty"
            )

        questions_data = (
            question_generator.generate_questions(
                request.text,
                num_questions=request.num_questions
            )
        )

        questions = [

            QuizQuestion(
                question=q["question"],
                correct_answer=q["correct_answer"],
                options=q["options"],
                correct_option_index=q[
                    "correct_option_index"
                ],
                difficulty=q.get(
                    "difficulty",
                    "medium"
                )
            )

            for q in questions_data
        ]

        return QuizResponse(
            questions=questions,
            total_questions=len(questions),
            message="Quiz generated successfully"
        )

    except HTTPException:

        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# =========================================================
# GENERATE QUIZ FROM FILE
# =========================================================

@router.post(
    "/upload",
    response_model=QuizResponse
)

async def upload_document(
    file: UploadFile = File(...),
    num_questions: int = Form(5)
):

    try:

        text = extract_text_from_file(file)

        if not text or len(text.strip()) < 20:

            raise HTTPException(
                status_code=400,
                detail="Could not extract enough text from file"
            )

        questions_data = (
            question_generator.generate_questions(
                text,
                num_questions=num_questions
            )
        )

        questions = [

            QuizQuestion(
                question=q["question"],
                correct_answer=q["correct_answer"],
                options=q["options"],
                correct_option_index=q[
                    "correct_option_index"
                ],
                difficulty=q.get(
                    "difficulty",
                    "medium"
                )
            )

            for q in questions_data
        ]

        return QuizResponse(
            questions=questions,
            total_questions=len(questions),
            message="Quiz generated successfully from file"
        )

    except HTTPException:

        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Error processing file: {str(e)}"
        )


# =========================================================
# HEALTH CHECK
# =========================================================

@router.get("/health")

async def health_check():

    return {
        "status": "ok",
        "service": "Quiz Generator"
    }

