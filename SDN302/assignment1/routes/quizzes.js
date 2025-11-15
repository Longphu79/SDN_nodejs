const router = require('express').Router();
const c = require('../controllers/quizController');

router.get('/', c.list);
router.get('/:quizId', c.getOne);
router.post('/', c.create);
router.put('/:quizId', c.update);
router.delete('/:quizId', c.remove);

module.exports = router;
