const router = require('express').Router();
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/:postId', authMiddleware.authenticate, commentController.createComment);
router.get('/:postId', commentController.getCommentsByPost);
router.delete('/:id', authMiddleware.authenticate, commentController.deleteComment);

module.exports = router;