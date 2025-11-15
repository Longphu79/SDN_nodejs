const router = require('express').Router();
const { listLaptop, createLaptop } = require('../controllers/laptopController');
const {authRequired} = require('../middleware/auth');

router.get('/', authRequired, listLaptop);
// tạo nhanh để có data test order:
router.post('/', authRequired, createLaptop);

module.exports = router;
