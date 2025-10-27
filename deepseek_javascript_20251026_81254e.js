import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header style={{background: '#667eea', color: 'white', padding: '1rem', textAlign: 'center'}}>
          <h1>💙 Soutien Ensemble</h1>
          <p>Vous n'êtes pas seul</p>
        </header>
        
        <main style={{padding: '2rem', maxWidth: '800px', margin: '0 auto'}}>
          <Routes>
            <Route path="/" element={
              <div style={{textAlign: 'center'}}>
                <h2>Bienvenue sur notre plateforme d'entraide</h2>
                <p>Un espace sûr pour partager et recevoir du soutien</p>
                <div style={{marginTop: '2rem'}}>
                  <button style={{background: '#ff6b6b', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', margin: '0 10px'}}>
                    S'inscrire
                  </button>
                  <button style={{background: 'transparent', color: '#667eea', border: '2px solid #667eea', padding: '10px 20px', borderRadius: '5px', margin: '0 10px'}}>
                    Se connecter
                  </button>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;