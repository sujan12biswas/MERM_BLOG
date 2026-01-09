const Comment = require('../models/Comment.model');

/**
 * Creates a new comment on a post.
 * Only authenticated users are allowed to comment.
 */

exports.createComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
  post: req.params.postId,
  author: req.user.id,
  content: req.body.content
});

    // REAL-TIME NOTIFICATION
    const io = req.app.get('io');

    // Populate post + author
    const populatedComment = await comment.populate([
      { path: 'author', select: 'name' },
      { path: 'post', select: 'title author' }
    ]);

    const postOwnerId = populatedComment.post.author.toString();

    io.to(postOwnerId).emit('new-comment', {
      postTitle: populatedComment.post.title,
      comment: populatedComment.content,
      commenter: populatedComment.author.name
    });

    res.status(201).json({
      success: true,
      data: populatedComment
    });
  } catch (err) {
    next(err);
  }
};


/**
 * Fetches all comments for a specific post.
 * Soft-deleted comments are excluded.
 */
exports.getCommentsByPost = async (req, res, next) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
      isDeleted: false
    })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};


/**
 * Updates a comment.
 * Only the comment owner or an admin can update it.
 */
exports.updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.commentId,
      { content: req.body.content },
      { new: true }
    ).populate('author', 'name email');

    res.status(200).json({
      success: true,
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Soft deletes a comment.
 * Users can delete only their own comments.
 * Admins can delete any comment.
 */
exports.deleteComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);

    if (!comment || comment.isDeleted) {
      return res.status(404).json({
        message: 'Comment not found'
      });
    }

    // Ownership or admin check
    if (
      comment.author.toString() !== req.user.id &&
      req.user.role !== 'ADMIN'
    ) {
      return res.status(403).json({
        message: 'You are not allowed to delete this comment'
      });
    }

    // Soft delete the comment
    comment.isDeleted = true;
    await comment.save();

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
