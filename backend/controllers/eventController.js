import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

const pick = (b) => ({
  title: b.title, organizer: b.organizer, description: b.description, date: b.date,
  location: b.location, category: b.category, seats: b.seats,
});

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getEvents = async (req, res) => {
  const { category, search, upcoming, sort } = req.query;
  const filter = {};
  if (typeof category === 'string' && category) filter.category = category;
  if (typeof search === 'string' && search) filter.title = { $regex: escapeRegex(search), $options: 'i' };
  if (upcoming === 'true') filter.date = { $gte: new Date() };

  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 50, 1), 100);

  const events = await Event.find(filter)
    .sort({ date: sort === 'desc' ? -1 : 1 })
    .skip((page - 1) * limit)
    .limit(limit);
  res.json(events);
};

export const searchEvents = async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!q) { res.status(400); throw new Error('Query q is required'); }
  const rx = new RegExp(escapeRegex(q), 'i');
  res.json(await Event.find({ $or: [{ title: rx }, { location: rx }, { category: rx }] }));
};

export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) { res.status(404); throw new Error('Event not found'); }
  const registered = await Registration.countDocuments({ event: event._id });
  res.json({ ...event.toObject(), registered, seatsLeft: Math.max(event.seats - registered, 0) });
};

export const createEvent = async (req, res) => {
  const event = await Event.create({ ...pick(req.body), createdBy: req.user._id });
  res.status(201).json(event);
};

export const updateEvent = async (req, res) => {
  if (req.body.seats !== undefined) {
    const registered = await Registration.countDocuments({ event: req.params.id });
    if (Number(req.body.seats) < registered) {
      res.status(400);
      throw new Error(`Cannot set seats below the ${registered} already registered`);
    }
  }
  const event = await Event.findByIdAndUpdate(req.params.id, pick(req.body), {
    returnDocument: 'after', runValidators: true,
  });
  if (!event) { res.status(404); throw new Error('Event not found'); }
  res.json(event);
};

export const deleteEvent = async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) { res.status(404); throw new Error('Event not found'); }
  await Registration.deleteMany({ event: event._id });
  res.json({ message: 'Event deleted' });
};
