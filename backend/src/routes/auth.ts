import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../schemas/User';

export const authRouter = Router();

const SignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1)
});

authRouter.post('/signup', async (req, res) => {
  const parsed = SignupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { email, password, name } = parsed.data;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ error: 'Email already in use' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash, name, roles: ['user'] });
  return res.status(201).json({ id: user._id, email: user.email, name: user.name });
});

const LoginSchema = z.object({ email: z.string().email(), password: z.string() });

authRouter.post('/login', async (req, res) => {
  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ sub: String(user._id), roles: user.roles }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true, secure: false, sameSite: 'lax', maxAge: 3600_000 });
  return res.json({ id: user._id, email: user.email, name: user.name, roles: user.roles });
});

authRouter.post('/logout', (req, res) => {
  res.clearCookie('token');
  return res.json({ ok: true });
});

authRouter.get('/me', async (req, res) => {
  const token = req.cookies?.token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : undefined);
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret') as { sub: string; roles?: string[] };
    const user = await User.findById(decoded.sub).select('-passwordHash');
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    return res.json({ id: user._id, email: user.email, name: user.name, roles: user.roles });
  } catch {
    return res.status(401).json({ error: 'Unauthorized' });
  }
});
