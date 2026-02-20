import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-icon">🔐</span>
            Secure Task Manager
          </h1>
          <p className="hero-subtitle">
            Organize your tasks, protect your privacy. A powerful authentication system built with modern technologies.
          </p>
          
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-lg">
              <span className="btn-icon">→</span>
              Get Started
            </Link>
            <Link to="/signup" className="btn btn-outline btn-lg">
              <span className="btn-icon">✨</span>
              Create Account
            </Link>
          </div>

          <div className="features-preview">
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <h3>Task Management</h3>
              <p>Create, organize and track your tasks</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Auth</h3>
              <p>Password hashing with bcrypt</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Responsive</h3>
              <p>Built with React and Node.js</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌐</div>
              <h3>Modern Stack</h3>
              <p>MongoDB, Express, React, Node</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="gradient-circle circle-1"></div>
          <div className="gradient-circle circle-2"></div>
          <div className="gradient-circle circle-3"></div>
          <div className="hero-illustration">
            <span className="illust-icon">📊</span>
          </div>
        </div>
      </div>

      <div className="tech-stack">
        <h2>Built With</h2>
        <div className="tech-items">
          <div className="tech-badge">React 19</div>
          <div className="tech-badge">Node.js</div>
          <div className="tech-badge">Express</div>
          <div className="tech-badge">MongoDB</div>
          <div className="tech-badge">Bcrypt</div>
        </div>
      </div>
    </div>
  );
}
