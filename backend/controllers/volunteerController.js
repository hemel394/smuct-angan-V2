import Volunteer from '../models/Volunteer.js';

export const applyVolunteer = async (req, res) => {
  const { name, email, phone, event, message } = req.body;
  const v = await Volunteer.create({ name, email, phone, event, message });
  res.status(201).json(v);
};

export const getVolunteers = async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  res.json(await Volunteer.find(filter).populate('event', 'title date').sort({ createdAt: -1 }));
};

export const updateVolunteerStatus = async (req, res) => {
  const v = await Volunteer.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { returnDocument: 'after', runValidators: true }
  );
  if (!v) { res.status(404); throw new Error('Application not found'); }
  res.json(v);
};

export const deleteVolunteer = async (req, res) => {
  const v = await Volunteer.findByIdAndDelete(req.params.id);
  if (!v) { res.status(404); throw new Error('Application not found'); }
  res.json({ message: 'Application deleted' });
};
