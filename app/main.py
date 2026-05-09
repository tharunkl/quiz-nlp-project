"""Main FastAPI Application"""

print('Importing FastAPI and dependencies...')
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
print('Importing routers and models...')
from app.routers import quiz
from app.models import HealthResponse

# Initialize FastAPI app

print('Initializing FastAPI app...')
app = FastAPI(
    title="AI-Based Quiz Generator",
    description="Generate multiple-choice quizzes from text using NLP",
    version="1.0.0"
)

# Add CORS middleware

print('Adding CORS middleware...')
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers

print('Including routers...')
app.include_router(quiz.router)
print('Router included.')


@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint - returns API information"""
    return HealthResponse(status="active", version="1.0.0")


@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint"""
    return HealthResponse(status="healthy", version="1.0.0")


if __name__ == "__main__":
    print('Running as main, starting uvicorn...')
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
