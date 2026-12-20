import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, lowercase: true, trim: true },
  phone:   { type: String, trim: true },
  event:   { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  message: { type: String },
  status:  { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
}, { timestamps: true });

export default mongoose.model('Volunteer', volunteerSchema);
