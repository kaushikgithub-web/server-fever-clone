import express from 'express';
import { createMessage, getMessagesByOrder } from '../controllers/messageController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, createMessage);
router.get('/:orderId', verifyToken , getMessagesByOrder);

export default router;
