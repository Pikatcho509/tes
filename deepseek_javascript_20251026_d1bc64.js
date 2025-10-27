const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 200
  },
  content: { 
    type: String, 
    required: true,
    maxlength: 5000
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  category: { 
    type: String, 
    enum: ['depression', 'anxiety', 'solitude', 'espoir', 'temoinage', 'besoin-aide'],
    required: true 
  },
  mood: {
    type: String,
    enum: ['triste', 'anxieux', 'colère', 'calme', 'espoir', 'mélancolique', 'perdu'],
    default: 'triste'
  },
  urgency: {
    type: String,
    enum: ['faible', 'moyen', 'élevé', 'urgence'],
    default: 'faible'
  },
  isAnonymous: { type: Boolean, default: false },
  supportCount: { type: Number, default: 0 },
  commentCount: { type: Number, default: 0 },
  tags: [{ type: String }],
  isActive: { type: Boolean, default: true }
}, { 
  timestamps: true 
});

// Index pour les recherches
postSchema.index({ category: 1, createdAt: -1 });
postSchema.index({ author: 1, createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);