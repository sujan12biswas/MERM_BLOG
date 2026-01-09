const postService = require('../services/post.service');
const Post = require('../models/Post.model');

exports.getPostBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      isDeleted: false
    }).populate('author', 'name email');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};


/**
 * Create a new post
 * - Only authenticated USER / ADMIN
 */
exports.createPost = async (req, res, next) => {
  try {
    const post = await postService.createPost(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all posts
 * - Used on Home page
 * - Returns both My Posts & Other Posts
 */
exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ isDeleted: false })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        posts
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single post by ID
 * - Used for Edit Post screen
 */
exports.getPostById = async (req, res, next) => {
  try {
    const post = await postService.getPostById(
      req.params.postId
    );

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update post
 * - Only post owner or ADMIN
 */
exports.updatePost = async (req, res, next) => {
  try {
    const updatedPost = await postService.updatePost(
      req.params.postId,
      req.body
    );

    res.status(200).json({
      success: true,
      data: updatedPost
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete post (Soft delete)
 * - Only post owner or ADMIN
 */
exports.deletePost = async (req, res, next) => {
  try {
    await postService.deletePost(req.params.postId);

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
