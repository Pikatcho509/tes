const express = require('express');
const Comment = require('../models/Comment');

const router = express.Router();

// Middleware d'authentification
const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Accès non autorisé' });
    }
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

// Créer un commentaire
router.post('/', auth, async (req, res) => {
  try {
    const { content, post, sentiment } = req.body;
    
    const comment = new Comment({
      content,
      post,
      sentiment,
      author: req.userId || 'temp-user' // À remplacer par l'ID réel
    });

    await comment.save();
    await comment.populate('author', 'username profile avatar');

    res.status(201).json({
      message: 'Commentaire ajouté avec succès',
      comment
    });
  } catch (error) {
    console.error('Erreur création commentaire:', error);
    res.status(500).json({ 
      message: 'Erreur lors de l\'ajout du commentaire' 
    });
  }
});

// Obtenir les commentaires d'une publication
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ 
      post: req.params.postId,
      isActive: true 
    })
      .populate('author', 'username profile avatar')
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ 
      message: 'Erreur lors de la récupération des commentaires' 
    });
  }
});

module.exports = router;