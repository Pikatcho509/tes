const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

const router = express.Router();

// Middleware d'authentification simple
const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Accès non autorisé' });
    }
    // Ici vous devriez vérifier le JWT
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

// Créer une publication
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, category, mood, urgency, isAnonymous, tags } = req.body;
    
    const post = new Post({
      title,
      content,
      category,
      mood,
      urgency,
      isAnonymous,
      tags,
      author: req.userId || 'temp-user' // À remplacer par l'ID réel de l'utilisateur
    });

    await post.save();
    await post.populate('author', 'username profile');

    res.status(201).json({
      message: 'Publication créée avec succès',
      post
    });
  } catch (error) {
    console.error('Erreur création post:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la création de la publication' 
    });
  }
});

// Obtenir toutes les publications
router.get('/', async (req, res) => {
  try {
    const { category, mood, page = 1, limit = 10 } = req.query;
    
    let filter = { isActive: true };
    if (category) filter.category = category;
    if (mood) filter.mood = mood;

    const posts = await Post.find(filter)
      .populate('author', 'username profile avatar')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Post.countDocuments(filter);

    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Erreur récupération posts:', error);
    res.status(500).json({ 
      message: 'Erreur lors de la récupération des publications' 
    });
  }
});

// Obtenir une publication spécifique
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username profile avatar');
    
    if (!post) {
      return res.status(404).json({ message: 'Publication non trouvée' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ 
      message: 'Erreur lors de la récupération de la publication' 
    });
  }
});

// Donner du soutien à une publication
router.post('/:id/support', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Publication non trouvée' });
    }

    post.supportCount += 1;
    await post.save();
    
    res.json({ 
      message: 'Soutien envoyé 💙',
      supportCount: post.supportCount 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Erreur lors de l\'envoi du soutien' 
    });
  }
});

module.exports = router;