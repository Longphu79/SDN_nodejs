const router = require('express').Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register); // yêu cầu “Users can register”
router.post('/login', login);

module.exports = router;
