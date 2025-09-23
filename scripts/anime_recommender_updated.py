# Content-Based Anime Recommendation System

import os
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import OneHotEncoder, MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity
from difflib import get_close_matches

class AnimeRecommender:
    def __init__(self, data_path):
        self.df = pd.read_csv(data_path)
        self.prepare_data()
        self.create_features()
        
    def prepare_data(self):
        # Clean and prepare the data
        self.df["Description"] = self.df["Description"].fillna("")
        self.df["Studio"] = self.df["Studio"].fillna("Unknown")
        self.df["Genre"] = self.df["Genre"].fillna("Unknown")
        self.df["Rating"] = pd.to_numeric(self.df["Rating"], errors="coerce").fillna(5.0)
        self.df["YearNum"] = pd.to_numeric(
            self.df["Year"].str.extract(r"(\d{4})")[0], 
            errors="coerce"
        ).fillna(2000)

    def create_features(self):
        # Text features with improved preprocessing
        tfidf = TfidfVectorizer(
            max_features=2000,
            stop_words="english",
            ngram_range=(1, 2)
        )
        desc_features = tfidf.fit_transform(self.df["Description"]).toarray()
        
        # Genre features with weighted categories
        genre_features = self.df["Genre"].str.get_dummies(sep=",").values
        
        # Studio features
        studio_encoder = OneHotEncoder(sparse_output=False, handle_unknown="ignore")
        studio_features = studio_encoder.fit_transform(self.df[["Studio"]])
        
        # Numeric features
        scaler = MinMaxScaler()
        numeric_features = scaler.fit_transform(
            self.df[["YearNum", "Rating"]]
        )
        
        # Combine features with optimized weights
        self.features = np.hstack([
            desc_features * 1.5,     # Description weight
            genre_features * 3.5,    # Genre weight (increased importance)
            studio_features * 0.8,   # Studio weight
            numeric_features * 1.2    # Year and Rating weight
        ])

    def recommend(self, title, n_recommendations=5):
        """Get anime recommendations based on title and similarity"""
        # Find closest matching title
        matches = get_close_matches(title, self.df["Anime"].tolist(), n=1, cutoff=0.3)
        if not matches:
            return []
            
        matched_title = matches[0]
        idx = self.df.index[self.df["Anime"] == matched_title][0]
        
        # Get similarities
        query_features = self.features[idx].reshape(1, -1)
        similarities = cosine_similarity(query_features, self.features)[0]
        
        # Apply rating boost
        rating_weights = self.df["Rating"].values / 10.0  # Normalize ratings
        similarities = similarities * (1 + rating_weights * 0.2)  # 20% rating influence
        
        # Get top recommendations
        top_indices = similarities.argsort()[::-1][1:n_recommendations+1]
        recommendations = []
        for i in top_indices:
            anime = self.df["Anime"].iloc[i]
            score = similarities[i]
            genre = self.df["Genre"].iloc[i]
            rating = self.df["Rating"].iloc[i]
            recommendations.append({
                "title": anime,
                "similarity": score,
                "genre": genre,
                "rating": rating
            })
        
        return recommendations

if __name__ == "__main__":
    recommender = AnimeRecommender("AnimeWorld.csv")
    recommendations = recommender.recommend("Death Note")
    
    print(f"\nRecommendations for 'Death Note':")
    for rec in recommendations:
        print(f"{rec['title']}")
        print(f"  Similarity: {rec['similarity']:.3f}")
        print(f"  Genre: {rec['genre']}")
        print(f"  Rating: {rec['rating']:.1f}\n")
