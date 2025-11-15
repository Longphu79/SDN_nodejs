const router = require('express').Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register); // default role = customer
router.post('/login', login);

module.exports = router;
