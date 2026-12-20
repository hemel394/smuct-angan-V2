import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';

const email = process.argv[2];
if (!email) { console.log('Usage: node utils/makeAdmin.js email'); process.exit(1); }

await mongoose.connect(process.env.MONGODB_URI);
const user = await User.findOneAndUpdate({ email }, { role: 'admin' }, { returnDocument: 'after' });
console.log(user ? `${user.email} is now admin` : 'User not found');
await mongoose.disconnect();
