import 'dotenv/config';
import mongoose from 'mongoose';
import Event from './models/Event.js';
import User from './models/User.js';
import Registration from './models/Registration.js';

const sampleEvents = [
  { title: 'Pitha Utshob 2026', description: 'Traditional pitha festival celebrated at SMUCT.', date: '2026-01-26', location: 'Open Field, SMUCT Campus', category: 'cultural', seats: 200 },
  { title: 'Himel Utshob 2026', description: 'Winter cultural festival with performances by students.', date: '2026-01-20', location: 'Muktomoncho, SMUCT Campus', category: 'cultural', seats: 200 },
  { title: 'Saraswati Puja 2026', description: 'Saraswati Puja celebration on campus.', date: '2026-01-23', location: 'SMUCT Campus', category: 'cultural', seats: 200 },
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  const adminUser = await User.findOne({ role: 'admin' });
  await Registration.deleteMany({});
  await Event.deleteMany({});
  await Event.insertMany(sampleEvents.map((e) => ({ ...e, createdBy: adminUser?._id })));
  console.log('Real events inserted successfully');
  process.exit(0);
} catch (error) {
  console.error('Error seeding database:', error);
  process.exit(1);
}
