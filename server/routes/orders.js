import { Router } from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler, httpError } from '../utils/http.js';

const router = Router();

// Prices and stock are always re-read from MongoDB; the client's numbers are never trusted.
router.post('/', protect, asyncHandler(async (req, res) => {
  const { items, shippingAddress = {}, paymentMethod = 'cod' } = req.body;
  if (paymentMethod !== 'cod') throw httpError(400, 'Cash on delivery is the only available payment method');
  if (!Array.isArray(items) || items.length === 0) throw httpError(400, 'Your cart is empty');
  for (const f of ['fullName', 'phone', 'address', 'city', 'postalCode']) {
    if (!String(shippingAddress[f] || '').trim()) throw httpError(400, `Shipping ${f} is required`);
  }

  const products = await Product.find({ _id: { $in: items.map((i) => i.product) } });
  const byId = new Map(products.map((p) => [p.id, p]));

  let total = 0;
  const orderItems = items.map((i) => {
    const p = byId.get(String(i.product));
    const qty = Number(i.qty);
    if (!p) throw httpError(404, 'A product in your cart no longer exists');
    if (!Number.isInteger(qty) || qty < 1) throw httpError(400, 'Quantity must be a whole number of 1 or more');
    if (p.stock < qty) throw httpError(400, `Only ${p.stock} left of ${p.name}`);
    total += p.price * qty;
    return { product: p._id, name: p.name, price: p.price, qty };
  });

  // Atomic stock decrement; fails if someone else bought the last unit meanwhile.
  for (const it of orderItems) {
    const r = await Product.updateOne({ _id: it.product, stock: { $gte: it.qty } }, { $inc: { stock: -it.qty } });
    if (r.modifiedCount === 0) throw httpError(409, `${it.name} just sold out`);
  }

  const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, total, paymentMethod, paymentStatus: 'pending' });
  res.status(201).json(order);
}));

router.get('/mine', protect, asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
}));

export default router;
