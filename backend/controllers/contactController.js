import Contact from '../models/Contact.js';

export const sendMessage = async (req, res) => {
  const { name, email, message } = req.body;
  const c = await Contact.create({ name, email, message });
  res.status(201).json({ message: 'Message sent', id: c._id });
};

export const getMessages = async (req, res) => {
  res.json(await Contact.find().sort({ createdAt: -1 }));
};

export const deleteMessage = async (req, res) => {
  const c = await Contact.findByIdAndDelete(req.params.id);
  if (!c) { res.status(404); throw new Error('Message not found'); }
  res.json({ message: 'Message deleted' });
};
