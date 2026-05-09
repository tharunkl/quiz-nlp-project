"""Text Processing Module"""
import re
import string
import nltk
from typing import List, Tuple
from nltk.tokenize import sent_tokenize, word_tokenize
from nltk.corpus import stopwords
from nltk.tag import pos_tag

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')
try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')
try:
    nltk.data.find('taggers/averaged_perceptron_tagger')
except LookupError:
    nltk.download('averaged_perceptron_tagger')


class TextProcessor:
    """
    Processes text and extracts relevant information for quiz generation.
    """
    
    def __init__(self):
        self.stop_words = set(stopwords.words('english'))
        self.important_pos_tags = {'NN', 'NNS', 'NNP', 'NNPS', 'VB', 'VBD', 'VBG', 'VBN', 'VBP', 'VBZ', 'JJ', 'JJR', 'JJS'}
    
    def clean_text(self, text: str) -> str:
        """
        Clean and normalize text.
        """
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        # Remove special characters but keep punctuation
        text = text.replace('\n', ' ')
        return text
    
    def extract_sentences(self, text: str) -> List[str]:
        """
        Extract sentences from text.
        """
        sentences = sent_tokenize(text)
        # Filter out very short sentences
        sentences = [s.strip() for s in sentences if len(s.split()) > 5]
        return sentences
    
    def extract_keywords(self, sentence: str) -> List[Tuple[str, str]]:
        """
        Extract important keywords (nouns, verbs, adjectives) with POS tags from a sentence.
        Returns list of (word, pos_tag) tuples.
        """
        tokens = word_tokenize(sentence)
        pos_tags = pos_tag(tokens)
        
        keywords = [
            (word, tag) for word, tag in pos_tags 
            if tag in self.important_pos_tags and word.lower() not in self.stop_words
            and word not in string.punctuation
        ]
        return keywords
    
    def get_sentence_score(self, sentence: str) -> float:
        """
        Score a sentence based on the importance of its keywords.
        Higher scores indicate more important sentences.
        """
        keywords = self.extract_keywords(sentence)
        if not keywords:
            return 0.0
        
        # Score is higher if sentence has more important keywords
        score = len(keywords) / len(sentence.split())
        return score
    
    def rank_sentences(self, sentences: List[str], top_n: int = None) -> List[Tuple[str, float]]:
        """
        Rank sentences by importance. Returns list of (sentence, score) tuples.
        """
        scored_sentences = [(s, self.get_sentence_score(s)) for s in sentences]
        ranked = sorted(scored_sentences, key=lambda x: x[1], reverse=True)
        
        if top_n:
            ranked = ranked[:top_n]
        
        return ranked
