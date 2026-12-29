import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const results = {};

const modules = {
  authController: '../controllers/user/authController.js',
  productController: '../controllers/user/productController.js',
  passwordController: '../controllers/user/passwordController.js',
  profileController: '../controllers/user/profileController.js',
  cartController: '../controllers/user/cartController.js',
  checkoutController: '../controllers/user/checkoutController.js',
  orderController: '../controllers/user/orderController.js',
  wishlistController: '../controllers/user/wishlistController.js',
  walletController: '../controllers/user/walletController.js',
};

for (const [name, path] of Object.entries(modules)) {
  try {
    await import(path);
    results[name] = 'OK';
  } catch(e) {
    results[name] = `FAIL: ${e.message}`;
  }
}

app.get('*', (req, res) => res.json(results));

export default app;
