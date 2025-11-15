const router = require('express').Router();
const { listUsers, deleteUser } = require('../controllers/userController');
const { authRequired, requireRole } = require('../Middleware/authRequired');

router.get('/',    authRequired, requireRole('admin'), listUsers);
router.delete('/:id', authRequired, requireRole('admin'), deleteUser);

module.exports = router;
