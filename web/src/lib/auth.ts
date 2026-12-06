import jwt from 'jsonwebtoken';
import { User } from '@/types/db';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export const signToken = (user: User): string => {
  return jwt.sign(
    {
      client_id: user.client_id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};
