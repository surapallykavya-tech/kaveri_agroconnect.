import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export async function protect(req, res, next) { try { const token = req.headers.authorization?.replace('Bearer ', ''); if (!token) return res.status(401).json({ message: 'Authentication required' }); const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret'); req.user = await User.findById(decoded.id); if (!req.user) return res.status(401).json({ message: 'User not found' }); next(); } catch { res.status(401).json({ message: 'Invalid or expired session' }); } }
export const allow = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'You do not have permission for this action' });
