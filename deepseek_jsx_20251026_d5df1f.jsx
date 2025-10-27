import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post, user, onSupport }) => {
  const [showComments, setShowComments] = useState(false);
  const [supportCount, setSupportCount] = useState(post.supportCount || 0);
  const [hasSupported, setHasSupported] = useState(false);

  const moodEmojis = {
    triste: '😔',
    anxieux: '😰',
    colère: '😠',
    calme: '😌',
    espoir: '✨',
    mélancolique: '🌧️',
    perdu: '😞'
  };

  const categoryLabels = {
    depression: 'Dépression',
    anxiety: 'Anxiété',
    solitude: 'Solitude',
    espoir: 'Message d\'espoir',
    temoinage: 'Témoignage',
    'besoin-aide': 'Besoin d\'aide'
  };

  const handleSupport = async () => {
    if (!user || hasSupported) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/posts/${post._id}/support`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setSupportCount(supportCount + 1);
        setHasSupported(true);
        if (onSupport) onSupport();
      }
    } catch (error) {
      console.error('Erreur de soutien:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
    
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          {post.isAnonymous ? (
            <>
              <span>🕵️</span>
              <span>Anonyme</span>
            </>
          ) : (
            <>
              <span>👤</span>
              <span>{post.author?.username || 'Utilisateur'}</span>
            </>
          )}
        </div>
        
        <div className="post-meta">
          <span className="post-category">
            {categoryLabels[post.category] || post.category}
          </span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        
        <div className="post-mood">
          {moodEmojis[post.mood] || '😊'}
        </div>
      </div>

      <h3>{post.title}</h3>
      
      <div className="post-content">
        {post.content}
      </div>

      <div className="post-footer">
        <div className="post-actions">
          <button 
            onClick={handleSupport}
            className="support-button"
            disabled={!user || hasSupported}
            title={!user ? "Connectez-vous pour soutenir" : "Envoyer du soutien"}
          >
            🤗 Soutenir ({supportCount})
          </button>
          
          <Link 
            to={`/posts/${post._id}`}
            className="comment-button"
          >
            💬 Commenter ({post.commentCount || 0})
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;