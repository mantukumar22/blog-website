const router = require('express').Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware.authenticate, postController.createPost);
router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.put('/:id', authMiddleware.authenticate, postController.updatePost);
router.delete('/:id', authMiddleware.authenticate, postController.deletePost);

module.exports = router;