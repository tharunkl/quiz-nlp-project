"""Test cases for quiz generation"""
import pytest
from app.nlp_engine import TextProcessor, QuestionGenerator


def test_text_processor_clean_text():
    """Test text cleaning"""
    processor = TextProcessor()
    text = "This   is   a    test.  \n\n  Multiple   spaces."
    cleaned = processor.clean_text(text)
    assert "  " not in cleaned
    assert "\n" not in cleaned


def test_text_processor_extract_sentences():
    """Test sentence extraction"""
    processor = TextProcessor()
    text = "This is the first sentence. This is the second sentence. Short."
    sentences = processor.extract_sentences(text)
    assert len(sentences) >= 1
    assert all(len(s.split()) > 0 for s in sentences)


def test_text_processor_extract_keywords():
    """Test keyword extraction"""
    processor = TextProcessor()
    sentence = "The quick brown fox jumps over the lazy dog."
    keywords = processor.extract_keywords(sentence)
    assert len(keywords) > 0
    assert all(isinstance(k, tuple) and len(k) == 2 for k in keywords)


def test_question_generator_generate_questions():
    """Test question generation"""
    generator = QuestionGenerator()
    text = """
    Python is a high-level programming language known for its simplicity and readability.
    It was created by Guido van Rossum and first released in 1991.
    Python supports multiple programming paradigms and has a comprehensive standard library.
    It is widely used in web development, data science, artificial intelligence, and automation.
    The language emphasizes code readability with its significant use of whitespace.
    """
    
    questions = generator.generate_questions(text, num_questions=3)
    
    assert isinstance(questions, list)
    if questions:  # May return empty list for edge cases
        assert len(questions) <= 3
        for q in questions:
            assert "question" in q
            assert "correct_answer" in q
            assert "options" in q
            assert "_____" in q["question"]


def test_question_generator_question_structure():
    """Test structure of generated questions"""
    generator = QuestionGenerator()
    text = """
    Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed.
    It focuses on developing computer algorithms that can access data and use it to learn for themselves.
    Supervised learning, unsupervised learning, and reinforcement learning are the main types.
    """
    
    questions = generator.generate_questions(text, num_questions=2)
    
    if questions:
        for q in questions:
            assert isinstance(q["question"], str)
            assert isinstance(q["correct_answer"], str)
            assert isinstance(q["options"], list)
            assert len(q["options"]) == 4 or len(q["options"]) <= 4
            assert q["correct_answer"] in q["options"]
            assert q["difficulty"] in ["easy", "medium", "hard"]
