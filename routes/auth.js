const router = require('express').Router();
const { signup, login, me, seedAdmin } = require('../controllers/auth');
const { protect } = require('../middlewares/auth');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', protect, me);
router.post('/seed-admin', seedAdmin);

module.exports = router;
