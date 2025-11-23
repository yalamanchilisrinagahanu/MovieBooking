import { useState, useEffect } from "react";
import "./Language.css";

// Mock data with proper movie poster URLs
const mockMoviesByLanguage = {
  English: [
    { 
      id: 1, 
      title: "The Dark Knight", 
      genre: "Action", 
      rating: 9.0,
      image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 2, 
      title: "Inception", 
      genre: "Sci-Fi", 
      rating: 8.8,
      image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 3, 
      title: "The Shawshank Redemption", 
      genre: "Drama", 
      rating: 9.3,
      image: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg"
    }
  ],
  Hindi: [
    { 
      id: 4, 
      title: "3 Idiots", 
      genre: "Comedy/Drama", 
      rating: 8.4,
      image: "https://m.media-amazon.com/images/M/MV5BNTkyOGVjMGEtNmQzZi00NzFlLTlhOWQtODYyMDc2ZGJmYzFhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 5, 
      title: "Dangal", 
      genre: "Sports/Drama", 
      rating: 8.3,
      image: "https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 6, 
      title: "Lagaan", 
      genre: "Sports/Drama", 
      rating: 8.1,
      image: "https://images.pexels.com/photos/4064076/pexels-photo-4064076.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1"
    }
  ],
  Spanish: [
    { 
      id: 7, 
      title: "The Secret in Their Eyes", 
      genre: "Thriller", 
      rating: 8.2,
      image: "https://m.media-amazon.com/images/M/MV5BMTgwNTI3OTczOV5BMl5BanBnXkFtZTcwMTM3MTUyMw@@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 8, 
      title: "Pan's Labyrinth", 
      genre: "Fantasy", 
      rating: 8.2,
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
    },
    { 
      id: 9, 
      title: "Talk to Her", 
      genre: "Drama", 
      rating: 7.9,
      image: "https://images.unsplash.com/photo-1585951237318-9ea5e175b891?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
    }
  ],
  French: [
    { 
      id: 10, 
      title: "Amélie", 
      genre: "Romance/Comedy", 
      rating: 8.3,
      image: "https://m.media-amazon.com/images/M/MV5BNDg4NjM1YjMtYmNhZC00MjM0LWFiZmYtNGY1YjA3MzZmODc5XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 11, 
      title: "The Intouchables", 
      genre: "Comedy/Drama", 
      rating: 8.5,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=750&q=80"
    },
    { 
      id: 12, 
      title: "Léon: The Professional", 
      genre: "Action/Thriller", 
      rating: 8.5,
      image: "https://m.media-amazon.com/images/M/MV5BOTgyMWQ0ZWUtN2Q2MS00NmY0LWI3OWMtNjFkMzZlNDZjNTk0XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_FMjpg_UX1000_.jpg"
    }
  ],
  Japanese: [
    { 
      id: 13, 
      title: "Spirited Away", 
      genre: "Animation/Fantasy", 
      rating: 8.6,
      image: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 14, 
      title: "Your Name", 
      genre: "Animation/Romance", 
      rating: 8.4,
      image: "https://m.media-amazon.com/images/M/MV5BODRmZDVmNzUtZDA4ZC00NjhkLWI2M2UtN2M0ZDIzNDcxYThjL2ltYWdlXkEyXkFqcGdeQXVyNTk0MzMzODA@._V1_FMjpg_UX1000_.jpg"
    }
  ],
  Korean: [
    { 
      id: 16, 
      title: "Parasite", 
      genre: "Drama/Thriller", 
      rating: 8.6,
      image: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 17, 
      title: "Oldboy", 
      genre: "Thriller/Mystery", 
      rating: 8.4,
      image: "https://m.media-amazon.com/images/M/MV5BMTI3NTQyMzU5M15BMl5BanBnXkFtZTcwMTM2MjgyMQ@@._V1_FMjpg_UX1000_.jpg"
    },
    { 
      id: 18, 
      title: "Train to Busan", 
      genre: "Horror/Action", 
      rating: 7.6,
      image: "https://m.media-amazon.com/images/M/MV5BMTkwOTQ4OTg0OV5BMl5BanBnXkFtZTgwMzQyOTM0OTE@._V1_FMjpg_UX1000_.jpg"
    }
  ]
};

export default function Language({ onBookClick }) {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // In a real app, you would fetch data based on the selected language
    setMovies(mockMoviesByLanguage[selectedLanguage] || []);
  }, [selectedLanguage]);

  const languages = Object.keys(mockMoviesByLanguage);

  return (
    <div className="language-page">
      <div className="language-header">
        <h2>Movies by Language</h2>
        <p>Discover amazing films from around the world</p>
      </div>
      
      <div className="language-selector">
        {languages.map((lang) => (
          <button
            key={lang}
            className={`language-btn ${selectedLanguage === lang ? 'active' : ''}`}
            onClick={() => setSelectedLanguage(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      <div className="movies-container">
        <h3 className="language-title">
          <span className="language-flag">{selectedLanguage === 'English' ? '🇺🇸' : 
            selectedLanguage === 'Hindi' ? '🇮🇳' :
            selectedLanguage === 'Spanish' ? '🇪🇸' :
            selectedLanguage === 'French' ? '🇫🇷' :
            selectedLanguage === 'Japanese' ? '🇯🇵' : '🇰🇷'}</span>
          {selectedLanguage} Movies
        </h3>
        
        {movies.length === 0 ? (
          <div className="no-movies">
            <p>No movies found in {selectedLanguage}.</p>
          </div>
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <div key={movie.id} className="movie-card">
                <div className="movie-image">
                  <img src={movie.image} alt={movie.title} />
                  <div className="movie-rating">{movie.rating}</div>
                </div>
                <div className="movie-info">
                  <h4>{movie.title}</h4>
                  <p className="movie-genre">{movie.genre}</p>
                  <p className="movie-duration">Rating: {movie.rating}/10</p>
                  <button 
                    className="book-btn"
                    onClick={() => onBookClick(movie)}
                  >
                    Book Tickets
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}