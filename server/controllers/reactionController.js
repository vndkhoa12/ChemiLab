import ReactionLog from '../models/ReactionLog.js';

export const createLog = async (req, res) => {
  try {
    const newLog = new ReactionLog(req.body);
    await newLog.save();
    res.status(201).json(newLog);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lưu log', error: error.message });
  }
};

export const getAllLogs = async (req, res) => {
  try {
    const logs = await ReactionLog.find().sort({ createdAt: -1 });
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy dữ liệu', error: error.message });
  }
};