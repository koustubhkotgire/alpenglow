import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler, httpError } from '../utils/http.js';

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw httpError(401, 'Please sign in to continue');

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw httpError(401, 'Session expired, please sign in again');
  }
  const user = await User.findById(payload.id);
  if (!user) throw httpError(401, 'Account no longer exists');
  req.user = user;
  next();
});

export const adminOnly = (req, res, next) =>
  req.user?.role === 'admin' ? next() : next(httpError(403, 'Admins only'));
