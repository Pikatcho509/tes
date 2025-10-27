import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const PostDetail = ({ user }) => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${id}`);
      if (response.ok) {
        const postData = await response.json();
        setPost(postData);
      }
    } catch (error) {
      console.error('Erreur chargement post:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/comments/post/${id}`);
      if (response.ok) {
        const commentsData = await response.json();
        setComments(commentsData);
      }
    } catch (error) {
      console.error('Erreur chargement commentaires:', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setCommentLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content: newComment,
          post: id,
          sentiment: 'encouragement'
        })
      });

      if (response.ok) {
        setNewComment('');
        fetchComments(); // Recharger les commentaires
        fetchPost(); // Mettre à jour le compteur
      }
    } catch (error) {
      console.error('Erreur envoi commentaire:', error);
    } finally {
      setCommentLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="posts-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Chargement de la publication...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="posts-container">
        <div className="no-posts">
          <p>📝 Publication non trouvée</p>
          <Link to="/posts" className="cta-button primary">
            Retour aux publications
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-container">
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/posts" style={{ color: '#667eea', textDecoration: 'none' }}>
          ← Retour aux publications
        </Link>
      </div>

      {/* Post */}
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
            <span className="post-category">{post.category}</span>
            <span>{new Date(post.createdAt).toLocaleDateString('fr-FR')}</span>
          </div>
        </div>

        <h1>{post.title}</h1>
        
        <div className="post-content" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          {post.content}
        </div>

        <div className="post-footer">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span>🤗 {post.supportCount} soutiens</span>
            <span>💬 {comments.length} commentaires</span>
          </div>
        </div>
      </div>

      {/* Section commentaires */}
      <div style={{ marginTop: '3rem' }}>
        <h2>Messages de soutien ({comments.length})</h2>
        
        {/* Formulaire de commentaire */}
        {user ? (
          <form onSubmit={handleCommentSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <label>Votre message de soutien</label>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Partagez un message bienveillant, encourageant..."
                rows="4"
                disabled={commentLoading}
                maxLength={1000}
              />
              <small style={{ color: '#666' }}>
                {newComment.length}/1000 caractères - Soyez bienveillant et respectueux
              </small>
            </div>
            <button 
              type="submit" 
              className="submit-button"
              disabled={!newComment.trim() || commentLoading}
              style={{ width: 'auto', padding: '10px 20px' }}
            >
              {commentLoading ? 'Envoi...' : 'Envoyer le message 💙'}
            </button>
          </form>
        ) : (
          <div style={{ 
            background: '#f0f8ff', 
            padding: '1.5rem', 
            borderRadius: '10px', 
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            <p>💙 Connectez-vous pour laisser un message de soutien</p>
            <Link to="/login" className="cta-button primary" style={{ marginTop: '1rem' }}>
              Se connecter
            </Link>
          </div>
        )}

        {/* Liste des commentaires */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {comments.map(comment => (
            <div key={comment._id} style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '10px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>👤</span>
                  <strong>{comment.author?.username || 'Utilisateur'}</strong>
                </div>
                <small style={{ color: '#666' }}>
                  {new Date(comment.createdAt).toLocaleDateString('fr-FR')}
                </small>
              </div>
              
              <p style={{ margin: 0, lineHeight: '1.6' }}>{comment.content}</p>
            </div>
          ))}

          {comments.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '3rem', 
              color: '#666',
              background: 'white',
              borderRadius: '10px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <p>💬 Aucun message de soutien pour le moment</p>
              <p>Soyez le premier à envoyer un message bienveillant</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;