const router = require('express').Router();
const { createOrder, listOrders, ordersByDate } = require('../controllers/orderController');
const {authRequired} = require('../middleware/auth');

router.post('/', authRequired, createOrder);
router.get('/', authRequired, listOrders);
router.get('/ByDate', authRequired, ordersByDate); // /orders/ByDate?start=...&end=...

module.exports = router;
