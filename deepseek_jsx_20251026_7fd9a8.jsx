import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Posts from './pages/Posts';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import Supporters from './pages/Supporters';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUserProfile(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={logout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />
            <Route path="/posts" element={<Posts user={user} />} />
            <Route path="/posts/:id" element={<PostDetail user={user} />} />
            <Route path="/create-post" element={<CreatePost user={user} />} />
            <Route path="/supporters" element={<Supporters />} />
            <Route path="/profile" element={<Profile user={user} />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <p>💙 Soutien Ensemble - Vous n'êtes pas seul</p>
            <div className="footer-links">
              <a href="/about">À propos</a>
              <a href="/contact">Contact</a>
              <a href="/confidentialite">Confidentialité</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;