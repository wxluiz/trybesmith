import { Product } from 'src/types/Product';
import { ServiceResponse } from 'src/types/ServiceResponse';
import ProductModel,
{ ProductInputtableTypes,
  ProductSequelizeModel,
} from '../database/models/product.model';

const create = async (product: ProductInputtableTypes): Promise<ServiceResponse<Product>> => {
  const newProduct = await ProductModel.create(product);

  return { status: 'CREATED', data: newProduct.dataValues };
};

const list = async (): Promise<ServiceResponse<ProductSequelizeModel[]>> => {
  const products = await ProductModel.findAll();

  return { status: 'OK', data: products };
};

export default {
  create,
  list,
};