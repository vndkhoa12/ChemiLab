# ChemiLab — Phòng Thí Nghiệm Hóa Học Ảo Tích Hợp AI

ChemiLab là ứng dụng web mô phỏng thí nghiệm Hóa học vô cơ phổ thông, giúp giải quyết rào cản về chi phí hóa chất và rủi ro an toàn của phòng thí nghiệm truyền thống, đồng thời thay thế cách học thuộc phương trình máy móc bằng trải nghiệm tương tác trực quan. Người dùng có thể kéo thả hóa chất vào bình phản ứng, tùy chỉnh điều kiện nhiệt độ hoặc chất xúc tác và trò chuyện với gia sư AI **ChemXAI** để được giải thích cơ chế phản ứng dựa trên chính lịch sử thí nghiệm của mình.

![Demo phản ứng hóa học có điều kiện nhiệt độ và Nhật ký phương trình](assets/reaction-demo.png)

<p align="center">
  <img src="assets/ai-tutor.png" alt="Trợ lý AI ChemXAI giải thích phản ứng theo ngữ cảnh" width="420" />
</p>

## Tính năng chính

- **Mô phỏng phản ứng bằng kéo thả (Drag & Drop):** Vẽ/di chuyển bình phản ứng trên Canvas, kéo thả nguyên tố và hợp chất từ kho hóa chất (hỗ trợ tìm kiếm theo tên/công thức và lọc theo nhóm chất) để kiểm tra phản ứng tức thì qua Reaction Engine.
- **Kiểm soát điều kiện thí nghiệm:** Tùy chỉnh gia nhiệt (Heat), làm lạnh (Cool) và chọn chất xúc tác (Catalyst) để mô phỏng chính xác điều kiện xảy ra phản ứng.
- **Trợ lý AI giải thích theo ngữ cảnh (ChemXAI):** Tích hợp Google Gemini API với Contextual Prompting, tự động đọc lịch sử thí nghiệm gần nhất và phản hồi cộng đồng để giải thích lý do phản ứng thành công hoặc thất bại, kèm nút tắt **Hỏi AI** trên từng dòng log.
- **Tài khoản & Nhật ký thí nghiệm:** Đăng ký/đăng nhập, tự động lưu lịch sử phản ứng kèm phương trình đã cân bằng vào MongoDB.
- **Cộng đồng & Góp ý:** Gửi phản hồi về kết quả thí nghiệm hoặc câu trả lời của AI; hệ thống gom nhóm theo từng phản ứng (MongoDB Aggregation) và ưu tiên hiển thị các phản ứng liên quan đến người dùng.

## Công nghệ sử dụng

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, `@dnd-kit/core`, `re-resizable`, Lucide React
- **Backend:** Node.js, Express.js (RESTful API)
- **Cơ sở dữ liệu:** MongoDB, Mongoose
- **AI:** Google Gemini API (`gemini-2.5-flash`) với Contextual Prompting

## Hướng dẫn chạy thử

**Yêu cầu:** Node.js (>= 18), MongoDB (local hoặc MongoDB Atlas) và Google Gemini API Key.

1. **Clone repository và cài đặt thư viện:**
   ```bash
   git clone https://github.com/vndkhoa12/ChemiLab.git
   cd ChemiLab
   npm install
   ```

2. **Cấu hình biến môi trường:**
   - Tạo file `server/.env` (tham khảo `server/.env.example`):
     ```env
     PORT=5000
     MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/chemilab
     ```
   - Tạo file `.env.local` ở thư mục gốc (tham khảo `.env.example`):
     ```env
     VITE_GEMINI_API_KEY=<your_gemini_api_key>
     ```

3. **Khởi chạy Backend và Frontend** (mở 2 cửa sổ terminal):
   ```bash
   # Terminal 1 — Backend (cổng 5000)
   npm run server

   # Terminal 2 — Frontend (cổng 5173)
   npm run dev
   ```

4. **Mở ứng dụng:** Truy cập `http://localhost:5173`, tạo tài khoản mới và bắt đầu thử nghiệm.
