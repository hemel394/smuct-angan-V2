import express from 'express';
import { sendMessage, getMessages, deleteMessage } from '../controllers/contactController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/', protect, admin, getMessages);
router.delete('/:id', protect, admin, deleteMessage);

export default router;
