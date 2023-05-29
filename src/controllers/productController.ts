import { Request, Response } from 'express';
import productService from '../services/productService';

const create = async (req: Request, res: Response): Promise<Response> => {
  const { name, price, orderId } = req.body;

  if (!name || !price || !orderId) return res.status(400).json({ message: 'Dados inválidos' });

  const newProduct = await productService.create({ name, price, orderId });

  const { orderId: order, ...productWithoutOrderId } = newProduct;

  return res.status(201).json(productWithoutOrderId);
};

const list = async (req: Request, res: Response): Promise<Response> => {
  const products = await productService.list();

  if (products.length === 0) return res.status(200).json([]);

  return res.status(200).json(products);
};

export default {
  create,
  list,
};