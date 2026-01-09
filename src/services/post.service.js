const Post = require('../models/Post.model');
const slugify = require('../utils/slugify');
/**
 * Fetch single post by ID
 */
const getPostById = async (postId) => {
  const post = await Post.findById(postId).populate(
    'author',
    'name email'
  );

  if (!post || post.isDeleted) {
    throw new Error('Post not found');
  }

  return post;
};

/**
 * Create post
 */
const createPost = async (data, userId) => {

    console.log("Data-->",data);
  const post = await Post.create({
    ...data,
    author: userId,
    slug: slugify(data.title)
  });

  return post;
};

/**
 * Update post
 */
const updatePost = async (postId, data) => {
  const post = await Post.findByIdAndUpdate(
    postId,
    data,
    { new: true }
  );

  if (!post) {
    throw new Error('Post not found');
  }

  return post;
};

/**
 * Soft delete post
 */
const deletePost = async (postId) => {
  const post = await Post.findByIdAndUpdate(
    postId,
    { isDeleted: true }
  );

  if (!post) {
    throw new Error('Post not found');
  }
};

module.exports = {
  getPostById,
  createPost,
  updatePost,
  deletePost
};
