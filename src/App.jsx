import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Genre from "./pages/Genre";
import Language from "./pages/Language";
import Upcoming from "./pages/Upcoming";
import Place from "./pages/Place";
import BookingModal from "./components/BookingModal";
import "./App.css";

function App() {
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
    <div className="app-container">
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home onBookClick={handleBookClick} />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/genre" element={<Genre onBookClick={handleBookClick} />} />
            <Route path="/language" element={<Language onBookClick={handleBookClick} />} />
            <Route path="/upcoming" element={<Upcoming />} />
            <Route path="/place" element={<Place />} />
          </Routes>
        </main>
        
        {showBookingModal && selectedMovie && (
          <BookingModal movie={selectedMovie} onClose={closeModal} />
        )}
      </Router>
    </div>
  );
}

export default App;