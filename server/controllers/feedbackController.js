import Feedback from '../models/Feedback.js';
import ReactionLog from '../models/ReactionLog.js';

// 1. Gửi feedback (GIỮ NGUYÊN)
export const sendFeedback = async (req, res) => {
  try {
    const { userId, contentRef, userFeedback, targetId, category } = req.body;

    const newFeedback = new Feedback({
      userId,
      contentRef,
      userFeedback,
      targetId,
      category: category || 'ai'
    });

    await newFeedback.save();

    if (category === 'log' && targetId) {
       await ReactionLog.findByIdAndUpdate(targetId, { $inc: { feedbackCount: 1 } });
    }

    res.status(201).json({ message: 'Thành công', data: newFeedback });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// --- 2. HÀM MỚI: NHÓM FEEDBACK THEO PHẢN ỨNG ---
export const getGroupedFeedbacks = async (req, res) => {
  try {
    const groupedData = await Feedback.aggregate([
      // Bước 1: Chỉ lấy feedback thuộc loại 'log' (phản ứng hóa học)
      { $match: { category: 'log' } },

      // Bước 2: Gom nhóm dựa trên nội dung phản ứng (contentRef)
      {
        $group: {
          _id: "$contentRef", // Key dùng để nhóm (VD: "2H2 + O2 -> 2H2O")
          total: { $sum: 1 }, // Đếm tổng số feedback trong nhóm này
          reviews: {
            $push: {          // Tạo mảng 'reviews' chứa chi tiết từng feedback
              userId: "$userId",
              text: "$userFeedback",
              date: "$createdAt"
            }
          }
        }
      },

      // Bước 3: Sắp xếp phản ứng nào nhiều feedback nhất lên đầu
      { $sort: { total: -1 } }
    ]);

    // Bước 4: Lấy thông tin Username từ ID (vì aggregate chỉ trả về ID thô)
    const result = await Feedback.populate(groupedData, {
        path: "reviews.userId",
        select: "username" // Chỉ lấy tên người dùng
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Lỗi gộp:", error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// 3. Lấy tất cả (GIỮ NGUYÊN)
export const getAllFeedbacks = async (req, res) => {
    try {
      const feedbacks = await Feedback.find().populate('userId', 'username').sort({ createdAt: -1 });
      res.status(200).json(feedbacks);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};