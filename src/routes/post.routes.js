const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const postOwner = require('../middlewares/postOwner.middleware');
const postController = require('../controllers/post.controller');


router.get(
  '/slug/:slug',
  auth,
  postController.getPostBySlug
);

/**
 * Get all posts
 * - Accessible to all authenticated users
 */
router.get('/', auth, postController.getAllPosts);

/**
 * 🔹 Get single post by ID (FOR EDIT)
 */
router.get(
  '/id/:postId',
  auth,
  postController.getPostById
);

/**
 * Create post
 * - USER and ADMIN
 */
router.post(
  '/',
  auth,
  role('USER', 'ADMIN'),
  postController.createPost
);

/**
 * Update post
 * - Only owner or ADMIN
 */
router.patch(
  '/:postId',
  auth,
  postOwner,
  postController.updatePost
);

/**
 * Delete post
 * - Only owner or ADMIN
 */
router.delete(
  '/:postId',
  auth,
  postOwner,
  postController.deletePost
);

module.exports = router;
