import { Router } from 'express';
import Product, { CATEGORIES } from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler, httpError } from '../utils/http.js';
import { imageForProduct } from '../utils/productImages.js';

const router = Router();

// GET /api/products?category=acne&search=serum&sort=price_asc
router.get('/', asyncHandler(async (req, res) => {
  const { category, search, sort } = req.query;
  const filter = {};
  if (category) {
    if (!CATEGORIES.includes(category)) throw httpError(400, 'Unknown category');
    filter.category = category;
  }
  if (search) filter.$text = { $search: String(search) };

  const sorts = { price_asc: { price: 1 }, price_desc: { price: -1 }, newest: { createdAt: -1 } };
  const products = await Product.find(filter).sort(sorts[sort] || { createdAt: -1 });
  res.json(products);
}));

// Category list with product counts for the filter bar.
router.get('/categories', asyncHandler(async (req, res) => {
  const counts = await Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]);
  const byKey = Object.fromEntries(counts.map((c) => [c._id, c.count]));
  res.json(CATEGORIES.map((key) => ({ key, count: byKey[key] || 0 })));
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw httpError(404, 'Product not found');
  res.json(product);
}));

// Admin-only management endpoints
router.post('/', protect, adminOnly, asyncHandler(async (req, res) => {
  const product = { ...req.body };
  if (!product.image) {
    const usedImages = await Product.find({ image: { $ne: '' } }).distinct('image');
    product.image = imageForProduct(product.name, product.category, usedImages);
  }
  res.status(201).json(await Product.create(product));
}));

router.put('/:id', protect, adminOnly, asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (Object.hasOwn(updates, 'image') && !updates.image) {
    const usedImages = await Product.find({ _id: { $ne: req.params.id }, image: { $ne: '' } }).distinct('image');
    updates.image = imageForProduct(updates.name, updates.category, usedImages);
  }
  const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!product) throw httpError(404, 'Product not found');
  res.json(product);
}));

router.delete('/:id', protect, adminOnly, asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw httpError(404, 'Product not found');
  res.json({ message: 'Product deleted' });
}));

export default router;
