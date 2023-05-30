import { Request, Response } from 'express';
import orderService from '../services/orderService';

const list = async (req: Request, res: Response): Promise<Response> => {
  const orders = await orderService.list();

  return res.status(200).json(orders.data);
};

export default {
  list,
};