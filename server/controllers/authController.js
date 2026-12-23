// Nhớ thêm .js vào đường dẫn import file nội bộ
import User from '../models/User.js'; 

// Tìm đến hàm register
export const register = async (req, res) => {
  try {
    // 1. Lấy dữ liệu từ client gửi lên
    // (Lưu ý: Thay 'username' bằng 'name' nếu Schema của bạn dùng 'name')
    const { username, email, password } = req.body; 

    // 2. Kiểm tra xem người dùng đã tồn tại chưa (Optional nhưng nên có)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã tồn tại" });
    }

    // 3. KHỞI TẠO BIẾN newUser (Đây là phần bạn bị thiếu)
    const newUser = new User({
      username, // hoặc name: username
      email,
      password, 
    });

    // 4. Lưu vào database
    await newUser.save();
    
    // 5. Trả về kết quả
    res.status(201).json({ message: 'Đăng ký thành công', user: newUser });
    
  } catch (error) {
    console.error("LỖI ĐĂNG KÝ:", error); 
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng' });
    }

    res.status(200).json({ message: 'Đăng nhập thành công', user });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
    
  }
};