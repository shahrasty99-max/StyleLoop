import express from 'express';
import {
  getCategories, getAllClothes, getClothById, createCloth, updateCloth, deleteCloth,
} from '../controllers/studentController.js';
import { protect, restrictTo } from '../controllers/authController.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/', getAllClothes);
router.get('/:id', getClothById);


router.post('/',  createCloth);
router.put('/:id', updateCloth);
router.delete('/:id',  deleteCloth);

export default router;
