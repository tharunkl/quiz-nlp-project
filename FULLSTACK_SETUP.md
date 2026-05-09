# AI-Based Quiz Generator - Full Stack Setup

Complete setup guide for running both backend and frontend of the AI-Based Quiz Generator.

## Quick Start

### 1. Backend Setup & Startup

```bash
# Navigate to project root
cd quiz-nlp-project

# Create and activate virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install backend dependencies
pip install -r requirements.txt

# Start the backend server
python main.py
```

Backend will be running at: **http://localhost:8000**
- API Docs: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

---

### 2. Frontend Setup & Startup (New Terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

Frontend will be running at: **http://localhost:3000**

---

## Full Application Flow

1. **Open Browser** → Visit `http://localhost:3000`
2. **Input Text** → Enter or paste text for quiz generation
3. **Select Questions** → Choose number of questions (1-20)
4. **Generate Quiz** → Click "Generate Quiz" button
5. **Take Quiz** → Answer questions and navigate
6. **View Results** → See score and answer review
7. **Retake** → Generate another quiz

---

## Project Structure

```
quiz-nlp-project/
├── app/                          # Backend FastAPI application
│   ├── main.py                   # FastAPI app
│   ├── models.py                 # Request/response models
│   ├── nlp_engine/
│   │   ├── text_processor.py     # Text analysis
│   │   └── question_generator.py # Question generation
│   └── routers/
│       └── quiz.py               # API endpoints
├── tests/                        # Backend tests
├── frontend/                     # React frontend
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── services/             # API integration
│   │   └── styles/               # CSS styling
│   ├── package.json
│   └── README.md
├── requirements.txt              # Python dependencies
├── main.py                       # Backend entry point
└── README.md                     # Full documentation
```

---

## Environment Variables

### Backend (.env)
```
HOST=0.0.0.0
PORT=8000
ENVIRONMENT=development
LOG_LEVEL=INFO
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

---

## Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Kill the process using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:8000 | xargs kill -9
```

**NLTK data not found:**
```python
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('averaged_perceptron_tagger')"
```

### Frontend Issues

**Port 3000 already in use:**
```bash
# Kill the process or specify different port
PORT=3001 npm start
```

**API not connecting:**
1. Ensure backend is running (`http://localhost:8000/health`)
2. Check frontend `.env` has correct `REACT_APP_API_URL`
3. Restart frontend after changing `.env`

**Dependencies conflict:**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## API Endpoints

### Quiz Generation
```
POST /api/quiz/generate
Content-Type: application/json

{
  "text": "Your text here...",
  "num_questions": 5
}
```

**Response:**
```json
{
  "questions": [
    {
      "question": "_____ is a programming language.",
      "correct_answer": "Python",
      "options": ["Java", "Python", "C++", "Ruby"],
      "correct_option_index": 1,
      "difficulty": "easy"
    }
  ],
  "total_questions": 1,
  "message": "Quiz generated successfully"
}
```

### Health Check
```
GET /health
```

---

## Testing

### Backend Tests
```bash
pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## Building for Production

### Backend
No special build needed. Just ensure dependencies are installed:
```bash
pip install -r requirements.txt
gunicorn app.main:app --workers 4
```

### Frontend
```bash
cd frontend
npm run build
```

Output will be in `frontend/build/` directory. Deploy this folder to your hosting service.

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| `ModuleNotFoundError: No module named 'app'` | Ensure virtual env is activated and in project root |
| `CORS error from frontend` | Backend CORS middleware is configured to accept all origins |
| `API endpoint not found` | Verify backend is running and check endpoint URL |
| `Blank quiz results` | Ensure text has enough content; try longer passages |
| `Port already in use` | Kill existing processes or use different ports |

---

## Performance Tips

- **Backend**: Run with `--reload` only in development
- **Frontend**: Use production build for better performance
- **General**: Clear browser cache and restart if issues occur

---

## Next Steps

- [ ] Deploy backend to cloud (Heroku, Railway, AWS)
- [ ] Deploy frontend (Vercel, Netlify)
- [ ] Set up CI/CD pipelines
- [ ] Add more features (premium questions, user accounts)
- [ ] Set up monitoring and logging

---

## Support

- Backend Docs: [README.md](README.md)
- Frontend Docs: [frontend/README.md](frontend/README.md)
- Fast API Docs: http://localhost:8000/docs (when running)

Enjoy generating quizzes! 🎯
