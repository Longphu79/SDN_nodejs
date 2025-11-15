const router = require('express').Router();
const { listUsers, deleteUser } = require('../controllers/userController');
const { authRequired } = require('../middleware/auth');

router.get('/', authRequired, listUsers);
router.delete('/:userId', authRequired, deleteUser);

module.exports = router;
