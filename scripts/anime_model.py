# <CHANGE> Updated to use the new simplified model approach
"""
Content-Based Anime Recommendation System
Updated with simplified, more efficient approach
"""

import os
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import OneHotEncoder, MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity
from difflib import get_close_matches

class AnimeRecommender:
    def __init__(self, data_path=None):
        # For demo purposes, we'll create sample data if no path provided
        if data_path and os.path.exists(data_path):
            self.df = pd.read_csv(data_path)
        else:
            # Create sample data for demonstration
            self.df = self.create_sample_data()
        self.prepare_data()
        self.create_features()
        
    def create_sample_data(self):
        """Create sample anime data for demonstration"""
        sample_data = {
            "Anime": [
                "Death Note", "Attack on Titan", "Naruto", "One Piece", "Dragon Ball Z",
                "Fullmetal Alchemist", "My Hero Academia", "Demon Slayer", "One Punch Man", "Tokyo Ghoul",
                "Hunter x Hunter", "Bleach", "Jujutsu Kaisen", "Mob Psycho 100", "Code Geass"
            ],
            "Description": [
                "A high school student discovers a supernatural notebook that kills anyone whose name is written in it",
                "Humanity fights for survival against giant humanoid Titans behind enormous walls",
                "A young ninja seeks recognition and dreams of becoming the Hokage",
                "A pirate searches for the ultimate treasure known as One Piece",
                "Warriors with incredible powers fight to protect Earth from various threats",
                "Two brothers use alchemy in their quest to find the Philosopher's Stone",
                "Students train to become professional superheroes in a world where superpowers are common",
                "A young boy becomes a demon slayer to save his sister who was turned into a demon",
                "A hero who can defeat any enemy with a single punch struggles with boredom",
                "A college student becomes a half-ghoul and must adapt to his new life",
                "A young boy searches for his father while taking the Hunter Examination",
                "A teenager gains Soul Reaper powers and protects the living world from evil spirits",
                "Students at a school for jujutsu sorcerers fight cursed spirits",
                "A middle school boy with psychic powers tries to live a normal life",
                "A student gains the power of Geass and leads a rebellion against an empire"
            ],
            "Genre": [
                "Supernatural,Thriller,Psychological", "Action,Drama,Fantasy", "Action,Adventure,Martial Arts",
                "Action,Adventure,Comedy", "Action,Adventure,Martial Arts", "Adventure,Drama,Fantasy",
                "Action,School,Superhero", "Action,Supernatural,Historical", "Action,Comedy,Superhero",
                "Action,Supernatural,Horror", "Adventure,Fantasy,Shounen", "Action,Supernatural,Shounen",
                "Action,School,Supernatural", "Comedy,Supernatural,School", "Mecha,Military,Drama"
            ],
            "Studio": [
                "Madhouse", "Pierrot", "Pierrot", "Toei Animation", "Toei Animation",
                "Bones", "Bones", "Ufotable", "Madhouse", "Pierrot",
                "Madhouse", "Pierrot", "MAPPA", "Bones", "Sunrise"
            ],
            "Year": [
                "2006", "2013", "2002", "1999", "1989",
                "2003", "2016", "2019", "2015", "2014",
                "2011", "2004", "2020", "2016", "2006"
            ],
            "Rating": [9.0, 9.0, 8.4, 9.0, 8.7, 9.1, 8.5, 8.7, 8.8, 8.0, 9.0, 8.2, 8.6, 8.7, 8.9]
        }
        return pd.DataFrame(sample_data)
        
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

    def get_all_anime(self):
        """Get all anime in the dataset"""
        return self.df[["Anime", "Genre", "Rating", "Year", "Description"]].to_dict('records')

# Global recommender instance
recommender = None

def get_recommender():
    global recommender
    if recommender is None:
        recommender = AnimeRecommender()
    return recommender

if __name__ == "__main__":
    rec = AnimeRecommender()
    recommendations = rec.recommend("Death Note")
    
    print(f"\nRecommendations for 'Death Note':")
    for rec_item in recommendations:
        print(f"{rec_item['title']}")
        print(f"  Similarity: {rec_item['similarity']:.3f}")
        print(f"  Genre: {rec_item['genre']}")
        print(f"  Rating: {rec_item['rating']:.1f}\n")
</parameter>

```tsx file="" isHidden
