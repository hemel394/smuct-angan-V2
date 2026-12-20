import Event from '../models/Event.js';

const pick = (b) => ({
  title: b.title, description: b.description, date: b.date,
  location: b.location, category: b.category, seats: b.seats,
});

export const getEvents = async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  res.json(await Event.find(filter).sort({ date: 1 }));
};

export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) { res.status(404); throw new Error('Event not found'); }
  res.json(event);
};

export const createEvent = async (req, res) => {
  const event = await Event.create({ ...pick(req.body), createdBy: req.user._id });
  res.status(201).json(event);
};

export const updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, pick(req.body), {
    returnDocument: 'after', runValidators: true,
  });
  if (!event) { res.status(404); throw new Error('Event not found'); }
  res.json(event);
};

export const deleteEvent = async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) { res.status(404); throw new Error('Event not found'); }
  res.json({ message: 'Event deleted' });
};

export const searchEvents = async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) { res.status(400); throw new Error('Query q is required'); }
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(safe, 'i');
  res.json(await Event.find({ $or: [{ title: rx }, { location: rx }, { category: rx }] }));
};

export const searchEvents = async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) { res.status(400); throw new Error('Query q is required'); }
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(safe, 'i');
  res.json(await Event.find({ $or: [{ title: rx }, { location: rx }, { category: rx }] }));
};
