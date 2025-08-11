import express from 'express';
import {
  createGig,
  getAllGigs,
  getGigById,
  getMyGigs,
  deleteGig
} from '../controllers/gigController.js';
import { gigImageUpload } from '../middlewares/upload.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, gigImageUpload, createGig);
router.get('/', getAllGigs);
router.get('/my', verifyToken, getMyGigs);
router.get('/:id', getGigById);
router.delete('/:id', verifyToken, deleteGig);

export default router;

