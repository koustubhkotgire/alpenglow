import { Router } from 'express';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler, httpError } from '../utils/http.js';

const router = Router();
router.use(protect, adminOnly);

router.get('/users', asyncHandler(async (_req, res) => {
  const users = await User.find({ role: 'user' }).select('firstName lastName email mobile createdAt').sort({ createdAt: -1 });
  res.json(users);
}));

router.get('/orders', asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate('user', 'firstName lastName email mobile').sort({ createdAt: -1 });
  res.json(orders);
}));

router.patch('/orders/:id', asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;
  const updates = {};
  if (status !== undefined) {
    if (!['placed', 'shipped', 'delivered', 'cancelled'].includes(status)) throw httpError(400, 'Invalid order status');
    updates.status = status;
  }
  if (paymentStatus !== undefined) {
    if (!['pending', 'paid'].includes(paymentStatus)) throw httpError(400, 'Invalid payment status');
    updates.paymentStatus = paymentStatus;
  }
  if (!Object.keys(updates).length) throw httpError(400, 'No valid order changes provided');
  const order = await Order.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
    .populate('user', 'firstName lastName email mobile');
  if (!order) throw httpError(404, 'Order not found');
  res.json(order);
}));

export default router;
