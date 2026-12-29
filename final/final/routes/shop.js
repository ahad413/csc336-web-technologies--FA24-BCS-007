const router = require('express').Router();

router.get('/', (req, res) => res.render('index', { title: 'Dawlance - Home' }));
router.get('/products/:id', (req, res) => res.render('product', { title: 'Mega T+ Inverter 10 CO | Dawlance' }));

module.exports = router;
