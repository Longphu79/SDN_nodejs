const router = require('express').Router();
const { listEvents, createEvent } = require('../controllers/eventController');
const { authRequired, requireRole } = require('../Middleware/authRequired');

router.get('/', listEvents); // công khai
router.post('/', authRequired, requireRole('admin'), createEvent);

module.exports = router;
