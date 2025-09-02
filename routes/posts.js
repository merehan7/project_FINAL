const router = require('express').Router();
const validate = require('../middlewares/validate');
const { protect } = require('../middlewares/auth');
const { uploadPostImage } = require('../middlewares/uploadLocal');
const { createPostSchema, updatePostSchema } = require('../validators/post');
const { createPost, getPosts, getPostById, updatePost, deletePost } = require('../controllers/posts');

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', protect, uploadPostImage, validate(createPostSchema), createPost);
router.patch('/:id', protect, uploadPostImage, validate(updatePostSchema), updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
