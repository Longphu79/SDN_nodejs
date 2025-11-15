const router = require('express').Router();
const c = require('../controllers/questionController');

router.get('/', c.list);
router.get('/:questionId', c.getOne);
router.post('/', c.create);
router.put('/:questionId', c.update);
router.delete('/:questionId', c.remove);

module.exports = router;
