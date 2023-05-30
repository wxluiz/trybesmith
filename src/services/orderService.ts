import { ServiceResponse } from 'src/types/ServiceResponse';
import ProductModel from '../database/models/product.model';
import OrderModel from '../database/models/order.model';

type OrderList = {
  id: number;
  userId: number;
  productIds: number[]
};

const list = async (): Promise<ServiceResponse<OrderList[]>> => {
  const orders = await OrderModel.findAll({
    include: [{
      model: ProductModel,
      as: 'productIds',
      attributes: ['id'],
    }],
  });

  const mapProducts = (productsIds?: { id: number }[]): number[] => {
    if (!productsIds) return [];

    return productsIds.map((product) => product.id);
  }; 

  const allOrders = orders.map(({ dataValues: { id, userId, productIds } }) => ({
    id,
    userId,
    productIds: mapProducts(productIds),
  }));

  return { status: 'OK', data: allOrders };
};

export default {
  list,
};