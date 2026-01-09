const User = require('../models/User.model');
const Post = require('../models/Post.model');
const Comment = require('../models/Comment.model');

/**
 * Fetches dashboard statistics for admin panel.
 * This data is usually shown as cards or charts on admin UI.
 */
const getDashboardStats = async () => {
  const totalUsers = await User.countDocuments();
  const totalPosts = await Post.countDocuments({ isDeleted: false });
  const totalComments = await Comment.countDocuments({ isDeleted: false });

  return {
    totalUsers,
    totalPosts,
    totalComments
  };
};

/**
 * Fetches paginated list of users.
 * Pagination ensures large datasets are handled efficiently.
 */
const getUsers = async (page, limit) => {
  const skip = (page - 1) * limit;

  const users = await User.find()
    .skip(skip)
    .limit(limit)
    .select('-password')
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments();

  return {
    totalUsers,
    currentPage: page,
    totalPages: Math.ceil(totalUsers / limit),
    users
  };
};

/**
 * Fetches paginated list of posts for admin.
 * Soft deleted posts are excluded by default.
 */
const getPosts = async (page, limit) => {
  const skip = (page - 1) * limit;

  const posts = await Post.find() // ⬅️ remove filter
    .populate('author', 'name email')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalPosts = await Post.countDocuments();

  return {
    totalPosts,
    currentPage: page,
    totalPages: Math.ceil(totalPosts / limit),
    posts
  };
};

/**
 * Bans a user by setting the isBanned flag.
 */
const banUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  if (user.role === 'ADMIN') {
    throw new Error('Admin users cannot be banned');
  }

  user.isBanned = true;
  await user.save();

  return user;
};

/**
 * Removes ban from a user.
 */
const unbanUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  user.isBanned = false;
  await user.save();

  return user;
};

/**
 * Permanently deletes a user.
 * This action should be used carefully.
 */
const deleteUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  if (user.role === 'ADMIN') {
    throw new Error('Admin users cannot be deleted');
  }

  await user.deleteOne();
};

/**
 * Soft deletes a post.
 * The post is hidden from users but remains in the database.
 */
const softDeletePost = async (postId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  post.isDeleted = true;
  await post.save();

  return post;
};

/**
 * Restores a previously soft-deleted post.
 */
const restorePost = async (postId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  post.isDeleted = false;
  await post.save();

  return post;
};

/**
 * Soft deletes a comment.
 * The comment will no longer appear under the post.
 */
const softDeleteComment = async (commentId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  comment.isDeleted = true;
  await comment.save();

  return comment;
};

/**
 * Restores a previously soft-deleted comment.
 */
const restoreComment = async (commentId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  comment.isDeleted = false;
  await comment.save();

  return comment;
};

module.exports = {
  getDashboardStats,
  getUsers,
  getPosts,
  banUser,
  unbanUser,
  deleteUser,
  softDeletePost,
  restorePost,
  softDeleteComment,
  restoreComment
};
