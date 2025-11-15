const router = require('express').Router();
const { createBooking, cancelBooking, listBookings, bookingsByDate } = require('../controllers/bookingController');
const { authRequired } = require('../Middleware/authRequired'); // RBAC nằm trong controller (check owner vs admin)

router.post('/', authRequired, createBooking);
router.patch('/:id/cancel', authRequired, cancelBooking);
router.get('/', authRequired, listBookings);
router.get('/byDate', authRequired, bookingsByDate);

module.exports = router;
