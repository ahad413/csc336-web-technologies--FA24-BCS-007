function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`));
  next();
}

function locals(req, res, next) {
  res.locals.cartCount = (req.session.cart || []).reduce((sum, i) => sum + i.qty, 0);
  res.locals.flash = { success: req.flash('success'), error: req.flash('error') };
  next();
}

module.exports = { requestLogger, locals };
