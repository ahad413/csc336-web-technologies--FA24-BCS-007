const router = require('express').Router();
const { isValidObjectId } = require('mongoose');
const Product = require('../models/Product');
const { Q } = require('../config');

const findProduct = (id) => (isValidObjectId(id) ? Product.findById(id) : null);
const without = (cart, id) => cart.filter((i) => i.productId !== id);
function back(req, res) {
  const ref = req.get('referer');
  res.redirect(ref && URL.canParse(ref) ? new URL(ref).pathname : '/');
}

// add and update share the same limit rules
async function setQty(req, res, isAdd) {
  const { id } = req.params;
  let qty = Number(req.body?.quantity ?? 1);
  const cart = req.session.cart || [];
  if (!Number.isInteger(qty) || (isAdd && qty < 1)) {
    req.flash('error', 'Enter a valid whole number');
    return back(req, res);
  }
  if (!isAdd && qty <= 0) {
    req.session.cart = without(cart, id);
    return res.redirect('/cart');
  }
  const product = await findProduct(id);
  if (!product) {
    req.session.cart = without(cart, id);
    req.flash('error', 'That product no longer exists');
    return back(req, res);
  }
  const existing = cart.find((i) => i.productId === product.id);
  if (isAdd) qty += existing?.qty || 0;
  const limit = Math.min(Q, product.stock);
  if (product.stock < 1) req.flash('error', `${product.name} is out of stock`);
  else if (qty > limit) req.flash('error', `You can have at most ${limit} of ${product.name}`);
  else {
    if (existing) existing.qty = qty;
    else cart.push({ productId: product.id, qty });
    req.session.cart = cart;
    req.flash('success', `${product.name} ${isAdd ? 'added to cart' : 'quantity updated'}`);
  }
  back(req, res);
}

router.post('/add/:id', (req, res) => setQty(req, res, true));
module.exports = router;
