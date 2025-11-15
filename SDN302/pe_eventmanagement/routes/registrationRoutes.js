const router = require('express').Router();
const c = require('../controllers/registrationController');
const { authRequired, requireRole } = require('../middleware/auth');

// student: register / unregister
router.post('/registrations', authRequired, requireRole('student'), c.register);
router.delete('/registrations/:registrationId', authRequired, requireRole('student', 'admin'), c.unregister);

// admin: list & search
router.get('/listRegistrations', authRequired, requireRole('admin'), c.list);
router.get('/getRegistrationsByDate', authRequired, requireRole('admin'), c.byDate);

module.exports = router;
