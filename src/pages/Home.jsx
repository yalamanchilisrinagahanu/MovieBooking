import { useState } from "react";
import "./Home.css";
import BookingModal from "../components/BookingModal";

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 3,
    title: "Interstellar",
    genre: "Adventure",
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    genre: "Superhero",
    poster: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
  },
];

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleBookClick = (movie) => {
    setSelectedMovie(movie);
    setShowBookingModal(true);
  };

  const closeModal = () => {
    setShowBookingModal(false);
    setSelectedMovie(null);
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h2>🎥 Popular Movies</h2>
        <p>Book your favorite movies in just a few clicks!</p>
      </div>
      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <div className="movie-poster">
              <img src={movie.poster} alt={movie.title} />
            </div>
            <div className="movie-details">
              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>
              <button className="book-btn" onClick={() => handleBookClick(movie)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {showBookingModal && selectedMovie && (
        <BookingModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}