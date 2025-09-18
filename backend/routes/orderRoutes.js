import express from 'express';
import { bookOrder, getUserOrders } from '../controllers/productController.js';
import { verifyToken } from '../middlewares/verifyToken.js';

const router = express.Router();

// Create a new order
router.post('/orders', verifyToken, bookOrder);

// Get orders for a specific user
router.get('/orders/user/:userId', verifyToken, getUserOrders);

export default router;
