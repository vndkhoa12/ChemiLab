import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('Thiếu biến môi trường MONGO_URI trong server/.env');
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Lỗi kết nối DB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;


export default connectDB;