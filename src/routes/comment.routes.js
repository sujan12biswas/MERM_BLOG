const router = require('express').Router();
const commentController = require('../controllers/comment.controller');
const authMiddleware = require('../middlewares/auth.middleware');

/**
 * All comment routes require authentication.
 * Only logged-in users can create, update, or delete comments.
 */
router.use(authMiddleware);

/**
 * Create a new comment on a post
 * Example: POST /api/v1/comments/:postId
 */
router.post('/:postId', commentController.createComment);

/**
 * Get all comments for a specific post
 * Soft-deleted comments are excluded
 * Example: GET /api/v1/comments/:postId
 */
router.get('/:postId', commentController.getCommentsByPost);

/**
 * Update a comment
 * Only comment owner or admin can update
 * Example: PUT /api/v1/comments/update/:commentId
 */
router.put('/update/:commentId', commentController.updateComment);

/**
 * Delete a comment (soft delete)
 * Users can delete their own comments
 * Admins can delete any comment
 * Example: DELETE /api/v1/comments/delete/:commentId
 */
router.delete('/delete/:commentId', commentController.deleteComment);

module.exports = router;
