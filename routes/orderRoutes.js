import express from 'express';
import { createOrder, getUserOrders } from '../controllers/orderController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, createOrder);
router.get('/my', verifyToken, getUserOrders);

export default router;
