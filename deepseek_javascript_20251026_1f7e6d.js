const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  content: { 
    type: String, 
    required: true,
    maxlength: 1000
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  post: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Post', 
    required: true 
  },
  isSupportive: { type: Boolean, default: true },
  isProfessional: { type: Boolean, default: false },
  sentiment: {
    type: String,
    enum: ['positif', 'neutre', 'encouragement', 'conseil'],
    default: 'encouragement'
  },
  isActive: { type: Boolean, default: true }
}, { 
  timestamps: true 
});

// Mettre à jour le compteur de commentaires du post
commentSchema.post('save', async function() {
  const Post = mongoose.model('Post');
  await Post.findByIdAndUpdate(this.post, {
    $inc: { commentCount: 1 }
  });
});

module.exports = mongoose.model('Comment', commentSchema);