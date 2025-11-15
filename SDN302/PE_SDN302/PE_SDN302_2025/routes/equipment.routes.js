const router = require('express').Router();
const { listEquipment, createEquipment } = require('../controllers/equipmentController');
const {authRequired} = require('../middleware/auth');

router.get('/', authRequired, listEquipment);
router.post('/', authRequired, createEquipment);

module.exports = router;
