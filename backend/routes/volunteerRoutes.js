import express from 'express';
import { applyVolunteer, getVolunteers, updateVolunteerStatus, deleteVolunteer } from '../controllers/volunteerController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', applyVolunteer);
router.get('/', protect, admin, getVolunteers);
router.put('/:id/status', protect, admin, updateVolunteerStatus);
router.delete('/:id', protect, admin, deleteVolunteer);

export default router;
