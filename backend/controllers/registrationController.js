import Registration from '../models/Registration.js';
import Event from '../models/Event.js';

export const registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) { res.status(404); throw new Error('Event not found'); }
  if (event.date < new Date()) { res.status(400); throw new Error('Event already happened'); }

  const taken = await Registration.countDocuments({ event: event._id });
  if (taken >= event.seats) { res.status(400); throw new Error('Event is full'); }

  try {
    const reg = await Registration.create({ user: req.user._id, event: event._id });
    res.status(201).json(reg);
  } catch (err) {
    if (err.code === 11000) { res.status(400); throw new Error('Already registered'); }
    throw err;
  }
};

export const cancelRegistration = async (req, res) => {
  const reg = await Registration.findOneAndDelete({ user: req.user._id, event: req.params.eventId });
  if (!reg) { res.status(404); throw new Error('Registration not found'); }
  res.json({ message: 'Registration cancelled' });
};

export const getMyRegistrations = async (req, res) => {
  res.json(await Registration.find({ user: req.user._id }).populate('event').sort({ createdAt: -1 }));
};

export const getEventRegistrations = async (req, res) => {
  res.json(await Registration.find({ event: req.params.eventId }).populate('user', 'name email'));
};
