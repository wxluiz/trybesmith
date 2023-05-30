import express from 'express';
import productController from './controllers/productController';
import orderController from './controllers/orderController';

const app = express();

app.use(express.json());
app.get('/products', productController.list);
app.post('/products', productController.create);

app.get('/orders', orderController.list);

export default app;
