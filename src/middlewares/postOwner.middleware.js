const Post = require('../models/Post.model');

/**
 * Allows access if:
 * - User is ADMIN
 * - User is the owner of the post
 */
module.exports = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post || post.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Admin can do anything
    if (req.user.role === 'ADMIN') {
      req.post = post;
      return next();
    }

    // Regular user can only manage own posts
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not allowed to modify this post'
      });
    }

    req.post = post;
    next();
  } catch (error) {
    next(error);
  }
};
