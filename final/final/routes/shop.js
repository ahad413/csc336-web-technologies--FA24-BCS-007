const router = require('express').Router();
const { isValidObjectId } = require('mongoose');
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  res.render('index', { title: 'Dawlance - Home', products: await Product.find() });
});

router.get('/products/:id', async (req, res) => {
  const product = isValidObjectId(req.params.id) && await Product.findById(req.params.id);
  if (!product) return res.status(404).render('error', { title: 'Not found', heading: 'Product not found' });
  res.render('product', { title: `${product.name} | Dawlance`, product });
});

module.exports = router;
