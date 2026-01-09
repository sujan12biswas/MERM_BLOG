const adminService = require('../services/admin.service');

/**
 * Returns admin dashboard summary data.
 */
exports.getDashboardStats = async (req, res, next) => {
  try {
    const stats = await adminService.getDashboardStats();

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Returns paginated list of users.
 */
exports.getUsers = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await adminService.getUsers(page, limit);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Returns paginated list of posts.
 */
exports.getPosts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await adminService.getPosts(page, limit);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Bans a user.
 */
exports.banUser = async (req, res, next) => {
  try {
    const user = await adminService.banUser(req.params.userId);

    res.status(200).json({
      success: true,
      message: 'User banned successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Unbans a user.
 */
exports.unbanUser = async (req, res, next) => {
  try {
    const user = await adminService.unbanUser(req.params.userId);

    res.status(200).json({
      success: true,
      message: 'User unbanned successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Permanently deletes a user.
 */
exports.deleteUser = async (req, res, next) => {
  try {
    await adminService.deleteUser(req.params.userId);

    res.status(200).json({
      success: true,
      message: 'User deleted permanently'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Soft deletes a post.
 */
exports.softDeletePost = async (req, res, next) => {
  try {
    const post = await adminService.softDeletePost(req.params.postId);

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
      data: post
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Restores a soft-deleted post.
 */
exports.restorePost = async (req, res, next) => {
  try {
    const post = await adminService.restorePost(req.params.postId);

    res.status(200).json({
      success: true,
      message: 'Post restored successfully',
      data: post
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Soft deletes a comment.
 * The comment will no longer appear under the post.
 */
exports.softDeleteComment = async (req, res, next) => {
  try {
    const comment = await adminService.softDeleteComment(req.params.commentId);

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Restores a soft-deleted comment.
 */
exports.restoreComment = async (req, res, next) => {
  try {
    const comment = await adminService.restoreComment(req.params.commentId);

    res.status(200).json({
      success: true,
      message: 'Comment restored successfully',
      data: comment
    });
  } catch (error) {
    next(error);
  }
};
