const router = require('express').Router();
const { getAllRentals, createRentals, searchRentalByDate } = require('../controllers/rentalOrderController');
const {authRequired} = require('../middleware/auth');

router.get('/', authRequired, getAllRentals);
router.post('/', authRequired, createRentals);
router.get('/ByDate', authRequired, searchRentalByDate);

module.exports = router;
