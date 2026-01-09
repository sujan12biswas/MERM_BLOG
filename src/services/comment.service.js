const Comment = require('../models/Comment.model');
const Post = require('../models/Post.model');

/**
 * Creates a new comment on a post.
 * Ensures the post exists and is not soft-deleted.
 */
const createComment = async (postId, content, userId) => {
  // Check if the post exists and is active
  const post = await Post.findOne({
    _id: postId,
    isDeleted: false
  });

  if (!post) {
    throw new Error('Post not found');
  }

  // Create and save the comment
  const comment = await Comment.create({
    content,
    post: postId,
    author: userId
  });

  return comment;
};

/**
 * Fetches all comments for a specific post.
 * Soft-deleted comments are excluded.
 */
const getCommentsByPost = async (postId) => {
  return Comment.find({
    post: postId,
    isDeleted: false
  })
    .populate('author', 'name')
    .sort({ createdAt: -1 });
};

/**
 * Updates an existing comment.
 * Only the comment owner or an admin is allowed to update.
 */
const updateComment = async (commentId, content, user) => {
  const comment = await Comment.findById(commentId);

  if (!comment || comment.isDeleted) {
    throw new Error('Comment not found');
  }

  // Ownership or admin role check
  if (
    comment.author.toString() !== user.id &&
    user.role !== 'ADMIN'
  ) {
    throw new Error('Unauthorized action');
  }

  comment.content = content;
  await comment.save();

  return comment;
};

/**
 * Soft deletes a comment.
 * Users can delete only their own comments.
 * Admins can delete any comment.
 */
const deleteComment = async (commentId, user) => {
  const comment = await Comment.findById(commentId);

  if (!comment || comment.isDeleted) {
    throw new Error('Comment not found');
  }

  // Ownership or admin role check
  if (
    comment.author.toString() !== user.id &&
    user.role !== 'ADMIN'
  ) {
    throw new Error('Unauthorized action');
  }

  comment.isDeleted = true;
  await comment.save();
};

/**
 * Soft deletes a comment (Admin only).
 * Used by admin panel.
 */
const adminSoftDeleteComment = async (commentId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  comment.isDeleted = true;
  await comment.save();

  return comment;
};

/**
 * Restores a previously soft-deleted comment (Admin only).
 */
const adminRestoreComment = async (commentId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  comment.isDeleted = false;
  await comment.save();

  return comment;
};

module.exports = {
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
  adminSoftDeleteComment,
  adminRestoreComment
};
