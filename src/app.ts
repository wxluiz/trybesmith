import express from 'express';
import productController from './controllers/productController';
import orderController from './controllers/orderController';
import userController from './controllers/userController';

const app = express();

app.use(express.json());
app.get('/products', productController.list);
app.post('/products', productController.create);

app.get('/orders', orderController.list);

app.post('/login', userController.login);

export default app;
