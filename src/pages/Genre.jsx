import { useState } from "react";
import "./Genre.css";

// Mock movie data with working placeholder images
const movieData = [
  {
    id: 1,
    title: "The Dark Knight",
    genre: "Action",
    rating: 4.8,
    duration: "2h 32m",
    image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 2,
    title: "Superbad",
    genre: "Comedy",
    rating: 4.2,
    duration: "1h 53m",
    image: "https://images.pexels.com/photos/3945317/pexels-photo-3945317.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1"
  },
  {
    id: 3,
    title: "The Shawshank Redemption",
    genre: "Drama",
    rating: 4.9,
    duration: "2h 22m",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 4,
    title: "The Conjuring",
    genre: "Horror",
    rating: 4.1,
    duration: "1h 52m",
    image: "https://images.pexels.com/photos/4064076/pexels-photo-4064076.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1"
  },
  {
    id: 5,
    title: "The Notebook",
    genre: "Romance",
    rating: 4.0,
    duration: "2h 3m",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 6,
    title: "Inception",
    genre: "Sci-Fi",
    rating: 4.7,
    duration: "2h 28m",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 7,
    title: "Gone Girl",
    genre: "Thriller",
    rating: 4.3,
    duration: "2h 29m",
    image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 8,
    title: "John Wick",
    genre: "Action",
    rating: 4.5,
    duration: "1h 41m",
    image: "https://images.unsplash.com/photo-1585951237318-9ea5e175b891?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 9,
    title: "Bridesmaids",
    genre: "Comedy",
    rating: 3.9,
    duration: "2h 5m",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  },
  {
    id: 10,
    title: "Parasite",
    genre: "Drama",
    rating: 4.8,
    duration: "2h 12m",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
  }
];

const genres = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"];

// Genre icons mapping
const genreIcons = {
  Action: "🎬",
  Comedy: "😂",
  Drama: "🎭",
  Horror: "👻",
  Romance: "❤️",
  "Sci-Fi": "🚀",
  Thriller: "🔪"
};

export default function Genre({ onBookClick }) {
  const [selectedGenre, setSelectedGenre] = useState("Action");

  // Filter movies based on selected genre
  const filteredMovies = movieData.filter(movie => {
    return movie.genre === selectedGenre;
  });

  return (
    <div className="genre-page">
      {/* Combined header like Language.jsx */}
      <div className="genre-header">
        <h2>Movies by Genre</h2>
        <p>Discover amazing films from every genre</p>
      </div>
      
      {/* Genre filter buttons */}
      <div className="genre-buttons">
        {genres.map(genre => (
          <button
            key={genre}
            className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="movies-container">
        <h3 className="genre-title">
          <span className="genre-icon">{genreIcons[selectedGenre]}</span>
          {selectedGenre} Movies
        </h3>
        
        {/* Movie grid */}
        <div className="movies-grid">
          {filteredMovies.length > 0 ? (
            filteredMovies.map(movie => (
              <div key={movie.id} className="movie-card">
                <div className="movie-image">
                  <img src={movie.image} alt={movie.title} />
                  <div className="movie-rating">{movie.rating}/5</div>
                </div>
                <div className="movie-info">
                  <h4>{movie.title}</h4>
                  <p className="movie-genre">{movie.genre}</p>
                  <p className="movie-duration">{movie.duration}</p>
                  <button 
                    className="book-btn"
                    onClick={() => onBookClick(movie)}
                  >
                    Book Tickets
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-movies">
              <p>No movies found in this genre.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}