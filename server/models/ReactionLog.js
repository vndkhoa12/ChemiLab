import mongoose from 'mongoose';

const reactionLogSchema = new mongoose.Schema({
   userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
   },
    chemicals: {
    type: [String],
    required: true
  },
  result: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'Success'
  },

  balancedEquation: {
    type: String,
    required: false 
  },
 
  feedbackCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('ReactionLog', reactionLogSchema);