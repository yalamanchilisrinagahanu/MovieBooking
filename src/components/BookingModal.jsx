import { useState } from "react";
import "./BookingModal.css";

export default function BookingModal({ movie, onClose }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1); // 1: Select date/time, 2: Select seats, 3: Personal info

  // Generate dates for the next 7 days
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(today.getDate() + i);
    dates.push({
      value: date.toISOString().split('T')[0],
      display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    });
  }

  // Sample show times with availability status
  const showTimes = [
    { time: "10:00 AM", available: true },
    { time: "1:30 PM", available: true },
    { time: "4:00 PM", available: false },
    { time: "6:30 PM", available: true },
    { time: "9:00 PM", available: true }
  ];

  // Theater seating layout
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 8;
  const premiumRows = ['A', 'B']; // First two rows are premium

  const handleSeatSelect = (row, number) => {
    const seatId = `${row}${number}`;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      if (selectedSeats.length < 10) { // Max 10 seats
        setSelectedSeats([...selectedSeats, seatId]);
      } else {
        alert("You can select up to 10 seats maximum.");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${movie.title} on ${selectedDate} at ${selectedTime} for ${selectedSeats.length} seat(s)! Seats: ${selectedSeats.join(', ')}`);
    onClose();
  };

  const totalPrice = selectedSeats.length * (premiumRows.includes(selectedSeats[0]?.charAt(0)) ? 15 : 12);

  const renderSeatingLayout = () => {
    return (
      <div className="seating-layout">
        <div className="screen">Screen</div>
        <div className="seats-grid">
          {rows.map(row => (
            <div key={row} className="seat-row">
              <div className="row-label">{row}</div>
              {Array.from({ length: seatsPerRow }, (_, i) => i + 1).map(number => {
                const seatId = `${row}${number}`;
                const isPremium = premiumRows.includes(row);
                const isSelected = selectedSeats.includes(seatId);
                const isOccupied = Math.random() < 0.3; // Randomly mark some seats as occupied
                
                return (
                  <button
                    key={number}
                    type="button"
                    className={`seat ${isPremium ? 'premium' : ''} ${isSelected ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`}
                    onClick={() => !isOccupied && handleSeatSelect(row, number)}
                    disabled={isOccupied}
                    title={isOccupied ? "Already booked" : `Seat ${seatId}${isPremium ? ' (Premium)' : ''}`}
                  >
                    {number}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="seating-legend">
          <div className="legend-item">
            <div className="seat available"></div>
            <span>Available (${premiumRows.includes('A') ? '15' : '12'})</span>
          </div>
          <div className="legend-item">
            <div className="seat occupied"></div>
            <span>Occupied</span>
          </div>
          <div className="legend-item">
            <div className="seat selected"></div>
            <span>Selected</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content booking-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="movie-header">
          <h2>{movie.title}</h2>
          <p className="movie-genre">{movie.genre}</p>
        </div>
        
        <div className="booking-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Date & Time</div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Select Seats</div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Confirm</div>
        </div>
        
        <form onSubmit={handleSubmit} className="booking-form">
          {step === 1 && (
            <div className="form-step">
              <h3>Select Date & Time</h3>
              <div className="form-group">
                <label>Date:</label>
                <div className="date-options">
                  {dates.map(date => (
                    <button
                      key={date.value}
                      type="button"
                      className={`date-option ${selectedDate === date.value ? 'selected' : ''}`}
                      onClick={() => setSelectedDate(date.value)}
                    >
                      {date.display}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Time:</label>
                <div className="time-options">
                  {showTimes.map((show, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`time-option ${selectedTime === show.time ? 'selected' : ''} ${!show.available ? 'unavailable' : ''}`}
                      onClick={() => show.available && setSelectedTime(show.time)}
                      disabled={!show.available}
                    >
                      {show.time}
                      {!show.available && <span className="sold-out">Sold Out</span>}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="step-actions">
                <button type="button" className="next-btn" onClick={() => setStep(2)} disabled={!selectedDate || !selectedTime}>
                  Next: Select Seats
                </button>
              </div>
            </div>
          )}
          
          {step === 2 && (
            <div className="form-step">
              <h3>Select Your Seats</h3>
              <p>Selected: {selectedDate} at {selectedTime}</p>
              
              {renderSeatingLayout()}
              
              {selectedSeats.length > 0 && (
                <div className="selection-summary">
                  <h4>Selected Seats: {selectedSeats.join(', ')}</h4>
                  <p>Total: ${totalPrice}</p>
                </div>
              )}
              
              <div className="step-actions">
                <button type="button" className="back-btn" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="button" className="next-btn" onClick={() => setStep(3)} disabled={selectedSeats.length === 0}>
                  Next: Confirm Details
                </button>
              </div>
            </div>
          )}
          
          {step === 3 && (
            <div className="form-step">
              <h3>Confirm Your Booking</h3>
              
              <div className="booking-summary">
                <div className="summary-item">
                  <strong>Movie:</strong> {movie.title}
                </div>
                <div className="summary-item">
                  <strong>Date & Time:</strong> {selectedDate} at {selectedTime}
                </div>
                <div className="summary-item">
                  <strong>Seats:</strong> {selectedSeats.join(', ')}
                </div>
                <div className="summary-item">
                  <strong>Total:</strong> ${totalPrice}
                </div>
              </div>
              
              <div className="form-group">
                <label>Your Name:</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Email:</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="step-actions">
                <button type="button" className="back-btn" onClick={() => setStep(2)}>
                  Back
                </button>
                <button type="submit" className="confirm-btn">
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}