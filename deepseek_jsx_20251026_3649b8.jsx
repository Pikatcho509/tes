import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';

const Posts = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const url = filter === 'all' 
        ? '/api/posts' 
        : `/api/posts?category=${filter}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (response.ok) {
        setPosts(data.posts || []);
        // Extraire les catégories uniques
        const uniqueCategories = [...new Set((data.posts || []).map(post => post.category))];
        setCategories(uniqueCategories);
      }
    } catch (error) {
      console.error('Erreur de chargement des posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryLabels = {
    'all': 'Toutes les publications',
    'depression': 'Dépression',
    'anxiety': 'Anxiété',
    'solitude': 'Solitude',
    'espoir': 'Messages d\'espoir',
    'temoinage': 'Témoignages',
    'besoin-aide': 'Besoins d\'aide'
  };

  if (loading) {
    return (
      <div className="posts-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Chargement des publications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-container">
      <div className="posts-header">
        <h1>Espace d'expression</h1>
        <p>Lisez et soutenez les membres de notre communauté</p>
        
        {/* Filtres par catégorie */}
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          flexWrap: 'wrap', 
          justifyContent: 'center',
          margin: '2rem 0'
        }}>
          <button
            onClick={() => setFilter('all')}
            style={{
              padding: '0.5rem 1rem',
              border: `2px solid ${filter === 'all' ? '#667eea' : '#e0e0e0'}`,
              background: filter === 'all' ? '#667eea' : 'white',
              color: filter === 'all' ? 'white' : '#666',
              borderRadius: '20px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Toutes
          </button>
          
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              style={{
                padding: '0.5rem 1rem',
                border: `2px solid ${filter === category ? '#667eea' : '#e0e0e0'}`,
                background: filter === category ? '#667eea' : 'white',
                color: filter === category ? 'white' : '#666',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {categoryLabels[category] || category}
            </button>
          ))}
        </div>
      </div>

      {/* Bouton de création pour utilisateurs connectés */}
      {user && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/create-post" className="cta-button primary">
            ✍️ Partager mes sentiments
          </Link>
        </div>
      )}

      {/* Liste des posts */}
      <div className="posts-grid">
        {posts.map(post => (
          <PostCard 
            key={post._id} 
            post={post} 
            user={user}
            onSupport={fetchPosts}
          />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="no-posts">
          <p>📝 Aucune publication pour le moment</p>
          <p style={{ marginTop: '1rem' }}>
            {user ? (
              <Link to="/create-post" className="cta-button primary">
                Soyez le premier à partager
              </Link>
            ) : (
              <Link to="/register" className="cta-button primary">
                Rejoignez-nous pour partager
              </Link>
            )}
          </p>
        </div>
      )}

      {/* Message pour les non-connectés */}
      {!user && posts.length > 0 && (
        <div style={{ 
          textAlign: 'center', 
          marginTop: '3rem', 
          padding: '2rem',
          background: '#f0f8ff',
          borderRadius: '15px'
        }}>
          <h3>💙 Rejoignez la communauté</h3>
          <p style={{ margin: '1rem 0' }}>
            Connectez-vous pour soutenir les autres membres et partager vos propres sentiments
          </p>
          <Link to="/register" className="cta-button primary">
            Créer un compte
          </Link>
        </div>
      )}
    </div>
  );
};

export default Posts;