import { NextFunction, Request, Response } from 'express';

const productValidation = async (req: Request, res: Response, next: NextFunction) => {
  const { name, price, orderId } = req.body;

  if (!name) return res.status(400).json({ message: 'name is required' });
  if (!price) return res.status(400).json({ message: 'price is required' });
  if (!orderId) return res.status(400).json({ message: 'orderId is required' });

  next();
};

export default productValidation;