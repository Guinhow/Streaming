import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="landing-container">
      <div className="navbar">
        <div className="logo">Vagner's Streaming App</div>
        <div className="nav-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/register')}>Cadastro</button>
        </div>
      </div>

      <div className="landing-banner">
        <div className="banner-text">
          <h1>Descubra seu próximo conteúdo favorito</h1>
          <p>Assista a filmes, séries e músicas em um só lugar.</p>
          <button onClick={() => navigate('/register')}>Comece agora</button>
        </div>
      </div>

      <div className="landing-info">
        <h2>Por que escolher nosso streaming?</h2>
        <p>
          Plataforma moderna, intuitiva e cheia de conteúdo de entretenimento
          de qualidade. Explore, descubra e divirta-se!
        </p>
      </div>
    </div>
  );
}
