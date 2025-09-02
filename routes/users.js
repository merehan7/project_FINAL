const router = require('express').Router();
const validate = require('../middlewares/validate');
const { protect, restrictTo } = require('../middlewares/auth');
const { updateUserSchema } = require('../validators/user');
const { getUsers, getUserById, updateUser, deleteUser } = require('../controllers/users');

// Protect all routes below
router.use(protect);

router.get('/', restrictTo('admin'), getUsers);
router.get('/:id', getUserById);
router.put('/:id', validate(updateUserSchema), updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
