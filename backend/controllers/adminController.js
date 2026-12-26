import User from '../models/User.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import Volunteer from '../models/Volunteer.js';
import Contact from '../models/Contact.js';

export const getStats = async (req, res) => {
  const [users, events, registrations, volunteers, pendingVolunteers, messages] = await Promise.all([
    User.countDocuments(),
    Event.countDocuments(),
    Registration.countDocuments(),
    Volunteer.countDocuments(),
    Volunteer.countDocuments({ status: 'pending' }),
    Contact.countDocuments(),
  ]);
  res.json({ users, events, registrations, volunteers, pendingVolunteers, messages });
};
