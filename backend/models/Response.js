import mongoose from 'mongoose';

const responseSchema = new mongoose.Schema({
  inviteeName: {
    type: String,
    default: 'Special Someone'
  },
  accepted: {
    type: Boolean,
    default: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  foodPreferences: {
    type: [String],
    default: []
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Response = mongoose.model('Response', responseSchema);
export default Response;
