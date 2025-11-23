import { Link } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-header">
          <h2>Create Your Account</h2>
          <p>Join us to book your movie tickets easily</p>
        </div>
        
        <form className="signup-form">
          <div className="form-group">
            <input 
              type="text" 
              placeholder="Full Name" 
              className="form-input"
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="form-input"
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Password" 
              className="form-input"
              required 
            />
          </div>
          
          <button type="submit" className="signup-btn">Sign Up</button>
        </form>
        
        <p className="login-redirect">
          Already have an account? <Link to="/login" className="login-link">Log In</Link>
        </p>
      </div>
    </div>
  );
}