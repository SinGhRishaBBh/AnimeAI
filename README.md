# AnimeAI

A modern web application that provides personalized anime recommendations using machine learning and content-based filtering.

## 🚀 Features

* **Live Data Integration**: Fetches real-time anime data from the Jikan API
* **Advanced ML Pipeline**: 
  - TF-IDF vectorization for text processing
  - Feature engineering for genres, studios, and years
  - Dimensionality reduction using SVD
  - Neural network-based embeddings
* **Interactive Training Interface**: Real-time visualization of model training progress
* **Content-Based Recommendations**: Uses cosine similarity for accurate anime suggestions

## 🛠️ Tech Stack

* **Frontend**: Next.js, React, TypeScript
* **UI Components**: Tailwind CSS, Radix UI
* **Data Processing**: TensorFlow.js
* **API Integration**: Jikan API (MAL)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/SinGhRishaBBh/AnimeAI.git
cd AnimeAI
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=your_api_url_here
```

4. Run the development server:
```bash
npm run dev
```

## 🔄 Model Training

The recommendation model goes through several stages:
1. **Data Fetching**: Live anime data collection
2. **Text Processing**: Converting descriptions to TF-IDF vectors
3. **Feature Engineering**: Processing categorical and numerical data
4. **Dimensionality Reduction**: SVD for efficient representation
5. **Neural Network Training**: Generating embeddings
6. **Model Validation**: Computing similarity matrices

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- SinGhRishaBBh - *Initial work*

## 🙏 Acknowledgments

- [Jikan API](https://jikan.moe/) for providing anime data
- [MyAnimeList](https://myanimelist.net/) for being the source database
- All contributors who help improve this project

## 🔮 Future Improvements

- [ ] Add collaborative filtering
- [ ] Implement user profiles
- [ ] Add seasonal anime recommendations
- [ ] Improve model accuracy with more features
- [ ] Add batch processing for large datasets

## 🔗 Links

- GitHub Repository: [https://github.com/SinGhRishaBBh/AnimeAI](https://github.com/SinGhRishaBBh/AnimeAI)
- Live Demo: [https://youraianime.vercel.app/](https://youraianime.vercel.app/)
