import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler, httpError } from '../utils/http.js';
import { normalizeMobile } from '../utils/mobile.js';

const router = Router();

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = (u) => ({
  id: u._id,
  firstName: u.firstName,
  lastName: u.lastName,
  mobile: u.mobile,
  email: u.email,
  role: u.role,
});

router.post('/register', asyncHandler(async (req, res) => {
  const { firstName, lastName, mobile, email, password } = req.body;
  if (!firstName || !lastName || !mobile || !email || !password) {
    throw httpError(400, 'First name, last name, mobile number, email and password are required');
  }
  const cleanEmail = String(email).toLowerCase().trim();
  const cleanMobile = normalizeMobile(mobile);

  if (await User.findOne({ email: cleanEmail })) throw httpError(409, 'That email is already registered');
  if (await User.findOne({ mobile: cleanMobile })) throw httpError(409, 'That mobile number is already registered');

  // Schema validators check name, mobile and email formats; the password is hashed before saving.
  const user = await User.create({ firstName, lastName, mobile, email: cleanEmail, password });
  res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
}));

// Sign in with email OR mobile number. Owner access is limited to admin accounts.
const authenticate = async (req, ownerOnly = false) => {
  const identifier = String(req.body.identifier ?? req.body.email ?? '').trim();
  const { password } = req.body;
  if (!identifier || !password) throw httpError(400, 'Email or mobile number and password are required');

  const query = identifier.includes('@') ? { email: identifier.toLowerCase() } : { mobile: normalizeMobile(identifier) };
  const user = await User.findOne(query).select('+password');
  if (!user || !(await user.matchPassword(password))) throw httpError(401, 'Incorrect email/mobile or password');
  if (ownerOnly && user.role !== 'admin') throw httpError(403, 'This account does not have owner access');
  if (!ownerOnly && user.role === 'admin') throw httpError(403, 'Please use owner login for this account');
  return { token: signToken(user._id), user: publicUser(user) };
};

router.post('/login', asyncHandler(async (req, res) => res.json(await authenticate(req))));
router.post('/owner-login', asyncHandler(async (req, res) => res.json(await authenticate(req, true))));

router.get('/me', protect, (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
