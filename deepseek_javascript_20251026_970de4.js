const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes basiques pour tester
app.get('/api', (req, res) => {
  res.json({ message: 'API Soutien Ensemble - Vous n\'êtes pas seul 💙' });
});

app.get('/api/posts', (req, res) => {
  res.json({ 
    posts: [
      { 
        _id: '1', 
        title: 'Bienvenue sur Soutien Ensemble', 
        content: 'Vous n\'êtes pas seul. Ici, nous nous soutenons mutuellement.', 
        author: { username: 'Équipe Soutien' },
        category: 'espoir',
        mood: 'espoir',
        supportCount: 25,
        commentCount: 10,
        createdAt: new Date()
      }
    ] 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});