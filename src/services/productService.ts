import { Product } from 'src/types/Product';
import ProductModel,
{ ProductInputtableTypes,
  ProductSequelizeModel,
} from '../database/models/product.model';

const create = async (product: ProductInputtableTypes): Promise<Product> => {
  const newProduct = await ProductModel.create(product);

  return newProduct.dataValues;
};

const list = async (): Promise<ProductSequelizeModel[]> => {
  const products = await ProductModel.findAll();

  return products;
};

export default {
  create,
  list,
};