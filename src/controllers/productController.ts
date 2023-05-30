import { Request, Response } from 'express';
import productService from '../services/productService';

const create = async (req: Request, res: Response): Promise<Response> => {
  const { name, price, orderId } = req.body;

  if (!name || !price || !orderId) return res.status(400).json({ message: 'Dados inválidos' });

  const newProduct = await productService.create({ name, price, orderId });

  if (newProduct.status === 'CREATED') {
    const { orderId: order, ...productWithoutOrderId } = newProduct.data;
  
    return res.status(201).json(productWithoutOrderId);
  }

  return res.status(500).json({ message: 'Algo deu errado' });
};

const list = async (req: Request, res: Response): Promise<Response> => {
  const products = await productService.list();

  return res.status(200).json(products.data);
};

export default {
  create,
  list,
};