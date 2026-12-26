import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const sendUser = (user, res, status = 200) =>
  res.status(status).json({
    token: signToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });

const emailOk = (e) => /^\S+@\S+\.\S+$/.test(e);

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || !name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }
  if (!emailOk(email)) { res.status(400); throw new Error('Invalid email format'); }
  if (password.length < 6) { res.status(400); throw new Error('Password must be at least 6 characters'); }
  if (await User.findOne({ email: email.toLowerCase().trim() })) {
    res.status(400);
    throw new Error('Email already registered');
  }
  const user = await User.create({ name, email, password });
  sendUser(user, res, 201);
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400);
    throw new Error('Email and password are required');
  }
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }
  sendUser(user, res);
};

export const getMe = async (req, res) => {
  res.json(req.user);
};

export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 6) {
    res.status(400);
    throw new Error('Current password and a new password (min 6 characters) are required');
  }
  const user = await User.findById(req.user._id);
  if (!(await user.comparePassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }
  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password updated' });
};
