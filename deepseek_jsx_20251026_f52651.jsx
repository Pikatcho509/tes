import React from 'react';

const Supporters = () => {
  const resources = [
    {
      title: "Comment soutenir efficacement",
      tips: [
        "Écoutez sans jugement",
        "Validez leurs sentiments",
        "Évitez les conseils non sollicités",
        "Soyez présent régulièrement",
        "Encouragez les petites victoires"
      ]
    },
    {
      title: "Phrases bienveillantes",
      tips: [
        "Je suis là pour toi",
        "Tu n'es pas seul dans cette situation",
        "Ce que tu ressens est valide",
        "Prends tout ton temps",
        "Je t'écoute si tu as besoin de parler"
      ]
    },
    {
      title: "Signes d'alerte",
      tips: [
        "Isolement prolongé",
        "Changements d'humeur brutaux",
        "Paroles négatives persistantes",
        "Perte d'intérêt général",
        "Changements d'appétit ou de sommeil"
      ]
    }
  ];

  return (
    <div className="posts-container">
      <div className="posts-header">
        <h1>Espace Soutien</h1>
        <p>Ressources pour aider et être aidé en toute bienveillance</p>
      </div>

      <div style={{ 
        background: 'linear-gradient(135deg, #667eea, #764ba2)', 
        color: 'white', 
        padding: '2rem', 
        borderRadius: '15px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h2>💙 Votre soutien fait la différence</h2>
        <p>Chaque message bienveillant peut changer une journée, voire une vie</p>
      </div>

      <div className="features-grid" style={{ marginBottom: '3rem' }}>
        {resources.map((resource, index) => (
          <div key={index} className="feature-card">
            <h3>{resource.title}</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '1.5rem' }}>
              {resource.tips.map((tip, tipIndex) => (
                <li key={tipIndex} style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Section professionnels */}
      <div style={{ 
        background: '#f0f8ff', 
        padding: '2rem', 
        borderRadius: '15px',
        marginBottom: '2rem'
      }}>
        <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>👨‍⚕️ Aide professionnelle</h3>
        <p style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          Notre communauté est un complément, pas un substitue à l'aide professionnelle
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h4>Psychologues</h4>
            <p>Consultations remboursées avec le parcours de soin</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h4>Médecins traitants</h4>
            <p>Premier interlocuteur pour un accompagnement global</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h4>Associations</h4>
            <p>Groupes de parole et soutien par les pairs</p>
          </div>
        </div>
      </div>

      {/* Engagement de bienveillance */}
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '15px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h3>📜 Notre engagement</h3>
        <p style={{ marginBottom: '1rem' }}>
          Dans cet espace, nous nous engageons à :
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <span style={{ background: '#f0f8ff', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            Respect mutuel
          </span>
          <span style={{ background: '#f0f8ff', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            Confidentialité
          </span>
          <span style={{ background: '#f0f8ff', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            Non-jugement
          </span>
          <span style={{ background: '#f0f8ff', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            Écoute active
          </span>
          <span style={{ background: '#f0f8ff', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            Bienveillance
          </span>
        </div>
      </div>
    </div>
  );
};

export default Supporters;