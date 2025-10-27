import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ user }) => {
  const emergencyContacts = [
    { 
      name: 'SOS Dépression', 
      number: '0800 00 00 00',
      description: 'Écouté 24h/24, 7j/7',
      urgent: true
    },
    { 
      name: 'Écoute Suicide', 
      number: '3114',
      description: 'Numéro national gratuit',
      urgent: true
    },
    { 
      name: 'Fil Santé Jeunes', 
      number: '0 800 235 236',
      description: 'Pour les jeunes de 12 à 25 ans'
    }
  ];

  const features = [
    {
      icon: '✍️',
      title: 'Exprimez-vous librement',
      description: 'Partagez vos sentiments en toute confidentialité, anonymement si vous le souhaitez.'
    },
    {
      icon: '🤗',
      title: 'Recevez du soutien',
      description: 'Des messages bienveillants et encourageants de personnes qui comprennent.'
    },
    {
      icon: '👥',
      title: 'Rejoignez la communauté',
      description: 'Connectez-vous avec d\'autres personnes traversant des moments similaires.'
    },
    {
      icon: '💫',
      title: 'Trouvez de l\'espoir',
      description: 'Lisez les témoignages et messages d\'espoir de ceux qui s\'en sont sortis.'
    }
  ];

  return (
    <div className="home-container">
      {/* Section Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Vous n'êtes pas seul</h1>
          <p>
            Un espace sûr pour partager vos sentiments, être écouté et trouver du soutien 
            dans les moments difficiles. Ici, chaque voix compte.
          </p>
          <div className="hero-buttons">
            {!user ? (
              <>
                <Link to="/register" className="cta-button primary">
                  Rejoindre la communauté
                </Link>
                <Link to="/login" className="cta-button secondary">
                  Se connecter
                </Link>
              </>
            ) : (
              <>
                <Link to="/create-post" className="cta-button primary">
                  ✍️ Exprimer mes sentiments
                </Link>
                <Link to="/posts" className="cta-button secondary">
                  🤗 Soutenir les autres
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Ressources d'urgence */}
      <section className="emergency-resources">
        <h2>📞 Ressources immédiates</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          En cas de détresse immédiate, ces numéros sont disponibles 24h/24
        </p>
        <div className="resources-grid">
          {emergencyContacts.map((contact, index) => (
            <div 
              key={index} 
              className={`resource-card ${contact.urgent ? 'urgent' : ''}`}
            >
              <h3>{contact.name}</h3>
              <p>{contact.number}</p>
              <small>{contact.description}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="features">
        <h2>Comment ça marche ?</h2>
        <p style={{ marginBottom: '3rem', fontSize: '1.1rem', color: '#666', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Notre plateforme vous offre un environnement bienveillant pour traverser les moments difficiles
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea, #764ba2)', 
        color: 'white', 
        padding: '4rem 2rem', 
        borderRadius: '20px', 
        textAlign: 'center',
        margin: '2rem auto',
        maxWidth: '800px'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Prêt à partager ?</h2>
        <p style={{ marginBottom: '2rem', opacity: 0.9 }}>
          Rejoignez notre communauté bienveillante. Votre histoire peut aider quelqu'un d'autre.
        </p>
        {!user ? (
          <Link to="/register" className="cta-button primary" style={{ background: '#ff6b6b' }}>
            Commencer maintenant
          </Link>
        ) : (
          <Link to="/create-post" className="cta-button primary" style={{ background: '#ff6b6b' }}>
            ✍️ Écrire ma première publication
          </Link>
        )}
      </section>
    </div>
  );
};

export default Home;