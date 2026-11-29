const express = require('express');
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// Show all matching products or one product.
router.get('/', listProducts);
router.get('/:id', getProduct);
// Let administrators manage products.
router.post('/', authenticate, requireRole('admin'), createProduct);
router.put('/:id', authenticate, requireRole('admin'), updateProduct);
router.delete('/:id', authenticate, requireRole('admin'), deleteProduct);

module.exports = router;
