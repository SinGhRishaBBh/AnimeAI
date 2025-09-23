<div align="center">

# 🎯 AnimeAI

<img src="public/assets/logo.png" alt="AnimeAI Logo" width="200"/>

> Experience personalized anime recommendations powered by machine learning

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?style=flat-square&logo=vercel)](https://youraianime.vercel.app/)

[Live Demo](https://youraianime.vercel.app/) • [Features](#-features) • [Installation](#-installation) • [ML Pipeline](#-ml-pipeline)

</div>

## ✨ Features

### 🤖 Smart Recommendations
- **Live Data Integration**: Real-time anime data from Jikan API
- **ML-Powered Analysis**: Advanced content-based filtering
- **Smart Matching**: Cosine similarity for accurate suggestions

### 🎯 Technical Features
- **TF-IDF Processing**: Advanced text vectorization
- **Neural Networks**: Embedding generation
- **SVD**: Efficient dimensionality reduction

### 🎨 Modern Interface
- **Real-time Progress**: Training visualization
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: Customizable theme

## 🛠️ Tech Stack

typescript
const techStack = {
  frontend: {
    framework: 'Next.js 14',
    ui: ['React 18', 'Tailwind CSS', 'Radix UI'],
    language: 'TypeScript'
  },
  ml: {
    processing: 'TensorFlow.js',
    data: 'Jikan API',
    hosting: 'Vercel'
  }
}


## 📦 Quick Start

```bash
# Clone project
git clone https://github.com/SinGhRishaBBh/AnimeAI.git
cd AnimeAI

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Start development
npm run dev
```

## 🧠 ML Pipeline

```mermaid
graph LR
    A[Fetch Data] --> B[Process Text]
    B --> C[Engineer Features]
    C --> D[Reduce Dimensions]
    D --> E[Train Network]
    E --> F[Generate Recommendations]
```

### Pipeline Stages
1. **Data Collection** 📥
   - Fetch anime metadata
   - Clean and normalize
   - Handle missing data

2. **Text Processing** 📝
   - TF-IDF vectorization
   - Text normalization
   - Stop word removal

3. **Model Training** 🎯
   - Feature engineering
   - SVD reduction
   - Neural network training

## 💻 API Usage

```typescript
// Get anime recommendations
const getRecommendations = async (animeId: string) => {
  const response = await fetch('/api/recommend', {
    method: 'POST',
    body: JSON.stringify({ 
      animeId, 
      limit: 10 
    })
  });
  return await response.json();
};

// Get seasonal anime
const getSeasonalAnime = async (season: string) => {
  return await fetch(`/api/seasonal/${season}`).then(res => res.json());
};
```

## 🔮 Roadmap

- [ ] User-based collaborative filtering
- [ ] Profile management system
- [ ] Seasonal recommendations (🌸 Spring, ☀️ Summer, 🍂 Fall, ❄️ Winter)
- [ ] Batch processing optimization
- [ ] Embedding service with caching

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m '✨ Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 👤 Author

<div align="center">
  <a href="https://github.com/SinGhRishaBBh">
    <img src="https://github.com/SinGhRishaBBh.png" width="100px;" style="border-radius:50%"/>
    <br />
    <sub><b>SinGhRishaBBh</b></sub>
  </a>
</div>

## 🙏 Acknowledgments

- [Jikan API](https://jikan.moe/) for anime data
- [MyAnimeList](https://myanimelist.net/) for being the source database
- All our amazing contributors! ⭐

## ⭐ Support

If you find this project helpful, please give it a star!

<div align="center">

[![GitHub stars](https://img.shields.io/github/stars/SinGhRishaBBh/AnimeAI?style=social)](https://github.com/SinGhRishaBBh/AnimeAI/stargazers)

[⬆ back to top](#-animeai)

</div>
