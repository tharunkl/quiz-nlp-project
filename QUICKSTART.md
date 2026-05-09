# AI-Based Quiz Generator

## Quick Start

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the server:**
   ```bash
   python main.py
   ```

3. **Access the API:**
   - API Docs: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

4. **Test the API:**
   ```bash
   curl -X POST "http://localhost:8000/api/quiz/generate" \
     -H "Content-Type: application/json" \
     -d '{
       "text": "Python is a programming language created in 1991. It is widely used for web development and data science.",
       "num_questions": 3
     }'
   ```

## Project Documentation

See [README.md](README.md) for detailed documentation.
