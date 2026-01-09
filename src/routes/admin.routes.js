const router = require('express').Router();
const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const activityLogger = require('../middlewares/activityLogger.middleware');

/**
 * All admin routes are protected
 * and accessible only to ADMIN users.
 */
router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

/**
 * Dashboard statistics
 */
router.get('/dashboard', adminController.getDashboardStats);

/**
 * Paginated users list
 */
router.get('/users', adminController.getUsers);

/**
 * Paginated posts list
 */
router.get('/posts', adminController.getPosts);

/**
 * Ban a user
 */
router.patch(
  '/users/:userId/ban',
  activityLogger,
  adminController.banUser
);

/**
 * Unban a user
 */
router.patch(
  '/users/:userId/unban',
  activityLogger,
  adminController.unbanUser
);

/**
 * Permanently delete a user
 */
router.delete(
  '/users/:userId',
  activityLogger,
  adminController.deleteUser
);

/**
 * Soft delete a post
 */
router.patch(
  '/posts/:postId/delete',
  activityLogger,
  adminController.softDeletePost
);

/**
 * Restore a soft-deleted post
 */
router.patch(
  '/posts/:postId/restore',
  activityLogger,
  adminController.restorePost
);

/**
 * Soft delete a comment
 */
router.patch(
  '/comments/:commentId/delete',
  activityLogger,
  adminController.softDeleteComment
);

/**
 * Restore a soft-deleted comment
 */
router.patch(
  '/comments/:commentId/restore',
  activityLogger,
  adminController.restoreComment
);

module.exports = router;
