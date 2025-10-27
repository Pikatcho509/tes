import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePost = ({ user }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'depression',
    mood: 'triste',
    urgency: 'faible',
    isAnonymous: false,
    tags: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const moods = [
    { value: 'triste', label: '😔 Triste', emoji: '😔' },
    { value: 'anxieux', label: '😰 Anxieux', emoji: '😰' },
    { value: 'colère', label: '😠 Colère', emoji: '😠' },
    { value: 'calme', label: '😌 Calme', emoji: '😌' },
    { value: 'espoir', label: '✨ Plein d\'espoir', emoji: '✨' },
    { value: 'mélancolique', label: '🌧️ Mélancolique', emoji: '🌧️' },
    { value: 'perdu', label: '😞 Perdu', emoji: '😞' }
  ];

  const categories = [
    { value: 'depression', label: 'Dépression' },
    { value: 'anxiety', label: 'Anxiété' },
    { value: 'solitude', label: 'Solitude' },
    { value: 'espoir', label: 'Message d\'espoir' },
    { value: 'temoinage', label: 'Témoignage' },
    { value: 'besoin-aide', label: 'Besoin d\'aide' }
  ];

  const urgencyLevels = [
    { value: 'faible', label: 'Faible', color: '#4CAF50' },
    { value: 'moyen', label: 'Moyen', color: '#FF9800' },
    { value: 'élevé', label: 'Élevé', color: '#F44336' },
    { value: 'urgence', label: 'Urgence', color: '#D32F2F' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Veuillez remplir le titre et le contenu');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        navigate('/posts');
      } else {
        setError(data.message || 'Erreur lors de la création du post');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  if (!user) {
    return (
      <div className="create-post-container">
        <div className="create-post-card">
          <h2>Accès requis</h2>
          <p>Veuillez vous connecter pour partager vos sentiments.</p>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a href="/login" className="cta-button primary">Se connecter</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h1>Partagez vos sentiments</h1>
        <p>Votre voix compte. Exprimez-vous en toute sécurité 💙</p>

        {error && (
          <div style={{
            background: '#fff5f5',
            color: '#c53030',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '1px solid #fed7d7'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titre</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Comment vous sentez-vous aujourd'hui ?"
              required
              disabled={loading}
              maxLength={200}
            />
            <small style={{ color: '#666', display: 'block', marginTop: '0.5rem' }}>
              Décrivez brièvement votre état d'esprit
            </small>
          </div>

          <div className="form-group">
            <label>Votre message</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Décrivez vos sentiments, vos pensées, ce que vous traversez..."
              rows="8"
              required
              disabled={loading}
              maxLength={5000}
            />
            <small style={{ color: '#666', display: 'block', marginTop: '0.5rem' }}>
              {formData.content.length}/5000 caractères - Soyez aussi détaillé que vous le souhaitez
            </small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Humeur actuelle</label>
              <select
                name="mood"
                value={formData.mood}
                onChange={handleChange}
                disabled={loading}
              >
                {moods.map(mood => (
                  <option key={mood.value} value={mood.value}>
                    {mood.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Catégorie</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={loading}
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Niveau d'urgence</label>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {urgencyLevels.map(level => (
                <label key={level.value} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="radio"
                    name="urgency"
                    value={level.value}
                    checked={formData.urgency === level.value}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span style={{ 
                    color: level.color, 
                    fontWeight: formData.urgency === level.value ? 'bold' : 'normal' 
                  }}>
                    {level.label}
                  </span>
                </label>
              ))}
            </div>
            <small style={{ color: '#666', display: 'block', marginTop: '0.5rem' }}>
              Aidez la communauté à comprendre l'importance de votre message
            </small>
          </div>

          <div className="form-checkbox">
            <label>
              <input
                type="checkbox"
                name="isAnonymous"
                checked={formData.isAnonymous}
                onChange={handleChange}
                disabled={loading}
              />
              Publier anonymement
            </label>
            <small style={{ color: '#666', display: 'block', marginTop: '0.5rem' }}>
              Votre nom d'utilisateur ne sera pas visible
            </small>
          </div>

          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? 'Publication en cours...' : 'Partager avec la communauté 💙'}
          </button>
        </form>

        {/* Ressources d'urgence */}
        {formData.urgency === 'urgence' && (
          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: '#fff5f5',
            border: '2px solid #fed7d7',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#c53030', marginBottom: '1rem' }}>🚨 Aide immédiate disponible</h3>
            <p style={{ marginBottom: '1rem', color: '#666' }}>
              Si vous êtes en situation de crise, contactez immédiatement :
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <strong>SOS Dépression: <span style={{ color: '#c53030' }}>0800 00 00 00</span></strong>
              <strong>Écoute Suicide: <span style={{ color: '#c53030' }}>3114</span></strong>
              <strong>Urgences: <span style={{ color: '#c53030' }}>15</span></strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePost;