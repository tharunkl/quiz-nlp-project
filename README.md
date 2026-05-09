# AI-Based Quiz Generator

An intelligent quiz generation system that uses Natural Language Processing (NLP) to automatically generate multiple-choice questions from provided text.

## Features

- **Automatic Question Generation**: Extracts key concepts from text and generates relevant questions
- **Multiple-Choice Format**: Generates questions with correct answers and distractors
- **Difficulty Levels**: Estimates question difficulty (easy, medium, hard)
- **NLP-Based**: Uses spaCy and NLTK for text processing and analysis
- **FastAPI Backend**: RESTful API for easy integration
- **Flexible Input**: Accepts variable-length text input

## Tech Stack

- **Backend**: FastAPI with Uvicorn
- **NLP**: spaCy, NLTK
- **Language**: Python 3.8+
- **API Documentation**: Automatic Swagger UI

## Installation

### Prerequisites
- Python 3.8 or higher

- pip package manager

### Setup

1. **Clone or navigate to the project directory**
```bash
cd quiz-nlp-project
```

2. **Create a virtual environment (recommended)**
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Download NLP models** (automatic on first run, or manual):
```bash
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('averaged_perceptron_tagger')"
```

## Usage

### Start the Server

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The server will start at `http://localhost:8000`

### API Endpoints

#### 1. Health Check
```
GET /health
```
Response:
```json
{
  "status": "healthy",
  "version": "1.0.0"
}
```

#### 2. Generate Quiz
```
POST /api/quiz/generate

Content-Type: application/json
{
  "text": "Your input text here...",
  "num_questions": 5
}
```

**Request Parameters:**
- `text` (required): The input text to generate questions from (minimum 20 characters)
- `num_questions` (optional): Number of questions to generate (1-20, default: 5)

**Response:**
```json
{
  "questions": [
    {
      "question": "_____ is a high-level programming language known for its simplicity.",
      "correct_answer": "Python",
      "options": ["Java", "Python", "C++", "JavaScript"],
      "correct_option_index": 1,
      "difficulty": "easy"
    }
  ],
  "total_questions": 1,
  "message": "Quiz generated successfully"
}
```

### Interactive API Documentation

Visit `http://localhost:8000/docs` (Swagger UI) or `http://localhost:8000/redoc` (ReDoc) for interactive API documentation and testing.

## Example Usage

### Using cURL
```bash
curl -X POST "http://localhost:8000/api/quiz/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Python is a programming language. It was created in 1991. Python is used for web development and data science.",
    "num_questions": 3
  }'
```

### Using Python
```python
import requests

url = "http://localhost:8000/api/quiz/generate"
payload = {
    "text": "Machine learning is a subset of artificial intelligence. It enables systems to learn from data.",
    "num_questions": 5
}

response = requests.post(url, json=payload)
quiz = response.json()

for i, question in enumerate(quiz['questions'], 1):
    print(f"Question {i}: {question['question']}")
    print(f"Options: {', '.join(question['options'])}")
    print(f"Correct Answer: {question['correct_answer']}")
    print()
```

## Project Structure

```
quiz-nlp-project/
├── app/
│   ├── main.py                 # FastAPI application
│   ├── models.py               # Pydantic request/response models
│   ├── nlp_engine/
│   │   ├── __init__.py
│   │   ├── text_processor.py   # Text processing and analysis
│   │   └── question_generator.py # Question generation logic
│   └── routers/
│       ├── __init__.py
│       └── quiz.py             # Quiz generation endpoints
├── tests/
│   └── test_quiz_generator.py  # Unit tests
├── requirements.txt            # Project dependencies
├── README.md                   # This file
└── .env.example                # Environment variables example
```

## Running Tests

```bash
pytest tests/ -v
```

## Key Modules

### TextProcessor (`app/nlp_engine/text_processor.py`)
- **clean_text()**: Normalizes and cleans input text
- **extract_sentences()**: Breaks text into sentences
- **extract_keywords()**: Identifies important words (nouns, verbs, adjectives)
- **rank_sentences()**: Scores sentences by importance
- **get_sentence_score()**: Calculates importance scores

### QuestionGenerator (`app/nlp_engine/question_generator.py`)
- **generate_questions()**: Main method to create quiz from text
- **_generate_question_from_sentence()**: Creates individual questions
- **_generate_distractors()**: Generates wrong answer options
- **_estimate_difficulty()**: Assesses question complexity

## Development

### Adding to requirements during development:
```bash
pip install <package_name>
pip freeze > requirements.txt
```

## Performance Considerations

- **Processing Time**: Larger texts take longer to process
- **Question Quality**: Depends on text structure and topic clarity
- **Memory Usage**: Scales with input text size

## Limitations

- Requires well-structured, informative text (not tweets or single sentences)
- Question quality best with longer passages (300+ words)
- Limited to single-language processing (optimized for English)
- Diacritic issues with special characters in some languages

## Future Enhancements

- [ ] Support for multiple languages (via language detection)
- [ ] Question difficulty calibration with ML
- [ ] Different question types (true/false, fill-in-the-blank, matching)
- [ ] Answer explanation generation
- [ ] Web UI frontend
- [ ] Quiz persistence and scoring system
- [ ] Support for PDF and document upload

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## Contact

For questions or feedback, please open an issue on GitHub.
