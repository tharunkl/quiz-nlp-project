"""Question Generation Module"""
import random
from typing import List, Dict, Tuple
from .text_processor import TextProcessor


class QuestionGenerator:
    """
    Generates multiple-choice questions from text using NLP.
    """
    
    def __init__(self):
        self.text_processor = TextProcessor()
    
    def generate_questions(self, text: str, num_questions: int = 5) -> List[Dict]:
        """
        Generate quiz questions from input text.
        
        Args:
            text: Input text to generate questions from
            num_questions: Number of questions to generate
            
        Returns:
            List of question dictionaries with question, correct answer, and options
        """
        # Clean and process text
        cleaned_text = self.text_processor.clean_text(text)
        sentences = self.text_processor.extract_sentences(cleaned_text)
        
        if not sentences:
            return []
        
        # Rank sentences by importance
        ranked_sentences = self.text_processor.rank_sentences(sentences, top_n=num_questions)
        
        questions = []
        for sentence, score in ranked_sentences:
            question = self._generate_question_from_sentence(sentence)
            if question:
                questions.append(question)
        
        return questions[:num_questions]
    
    def _generate_question_from_sentence(self, sentence: str) -> Dict or None:
        """
        Generate a single question from a sentence.
        """
        keywords = self.text_processor.extract_keywords(sentence)
        
        if not keywords or len(keywords) < 2:
            return None
        
        # Select a keyword as the correct answer
        correct_answer_idx = random.randint(0, len(keywords) - 1)
        correct_answer, _ = keywords[correct_answer_idx]
        
        # Remove the answer from sentence to create the question
        sentence_without_answer = sentence.replace(correct_answer, "_____", 1)
        
        # Handle case where word appears multiple times
        if sentence.count(correct_answer.lower()) > 1:
            sentence_without_answer = sentence.replace(correct_answer, "_____", 1)
        
        if not self._is_valid_question(sentence_without_answer):
            return None
        
        # Generate distractors (wrong answers)
        distractors = self._generate_distractors(correct_answer, keywords, count=3)
        
        if len(distractors) < 3:
            return None
        
        # Prepare answer options
        options = [correct_answer] + distractors[:3]
        random.shuffle(options)
        
        correct_option_idx = options.index(correct_answer)
        
        return {
            "question": sentence_without_answer,
            "correct_answer": correct_answer,
            "options": options,
            "correct_option_index": correct_option_idx,
            "difficulty": self._estimate_difficulty(correct_answer)
        }
    
    def _generate_distractors(self, correct_answer: str, keywords: List[Tuple], count: int = 3) -> List[str]:
        """
        Generate distractor options (wrong answers).
        Uses similar keywords from the text as distractors.
        """
        distractors = []
        
        # Extract words from keywords that are not the correct answer
        potential_distractors = [
            word for word, _ in keywords 
            if word.lower() != correct_answer.lower()
        ]
        
        # If we don't have enough from keywords, add some generic options
        if len(potential_distractors) < count:
            generic_distractors = [
                "Not mentioned in text",
                "Unknown",
                "Uncertain"
            ]
            potential_distractors.extend(generic_distractors)
        
        # Randomly select distractors
        if potential_distractors:
            distractors = random.sample(potential_distractors, min(count, len(potential_distractors)))
        
        return distractors
    
    def _is_valid_question(self, question_text: str) -> bool:
        """
        Check if the generated question is valid.
        """
        # Question should have the blank
        if "_____" not in question_text:
            return False
        
        # Question should be at least a minimal length
        if len(question_text.split()) < 5:
            return False
        
        return True
    
    def _estimate_difficulty(self, answer: str) -> str:
        """
        Estimate difficulty level of the question based on answer word.
        """
        word_length = len(answer)
        
        if word_length < 4:
            return "easy"
        elif word_length < 8:
            return "medium"
        else:
            return "hard"
