import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  contentRef: {
    type: String, 
    required: true 
  },
  targetId: {
    type: String, 
    required: false
  },
  category: {
    type: String,
    enum: ['ai', 'log'], 
    default: 'ai'
  },
  // --- SỬA: Nội dung chữ là bắt buộc, bỏ rating ---
  userFeedback: {
    type: String, 
    required: true 
  },
  // Đã xóa trường rating
  // ------------------------------------------------
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Feedback', feedbackSchema);