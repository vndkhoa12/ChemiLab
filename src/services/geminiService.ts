import { LogEntry } from '../types';

// Đọc API Key từ biến môi trường (.env.local)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Hàm gọi nội bộ: Lấy và tóm tắt dữ liệu phản hồi từ cộng đồng.
 * @returns Chuỗi tóm tắt các phản hồi quan trọng.
 */
async function getFeedbackContext() {
    try {
        const response = await fetch('/api/feedback/grouped');

        if (!response.ok) {
            console.error("Lỗi Backend: /api/feedback/grouped trả về status:", response.status);
            return `DỮ LIỆU PHẢN HỒI CỘNG ĐỒNG KHÔNG KHẢ DỤ. (Lỗi kết nối Backend: ${response.status})`;
        }

        const groupedData = await response.json();

        if (!groupedData || groupedData.length === 0) {
            return "Không có dữ liệu phản hồi cộng đồng để tham khảo.";
        }

        // Tóm tắt 3 phản ứng có nhiều feedback nhất
        const summary = groupedData.slice(0, 3).map((group: any) => {
            const reviewsCount = group.reviews.length;
            const uniqueUsers = Array.from(new Set(group.reviews.map((r: any) => r.userId?.username))).length;

            return `Phản ứng "${group._id}" đã nhận ${reviewsCount} ý kiến từ ${uniqueUsers} người dùng. Các ý kiến gần đây cho thấy: "${group.reviews[0].text}"`;
        }).join("\n");

        return "Dữ liệu phản hồi cộng đồng:\n" + summary;

    } catch (error) {
        console.error("Lỗi mạng khi gọi Backend (getFeedbackContext):", error);
        return "LỖI: Không thể kết nối với server backend để lấy dữ liệu phản hồi.";
    }
}

// --- EXPORT HÀM KHỞI TẠO (Fix lỗi import) ---
export const initializeChat = (logs: LogEntry[]) => {
    console.log("Chat service initialized with current logs for context setup.");
};

/**
 * Gửi tin nhắn đến AI Tutor kèm theo lịch sử logs và context feedback.
 * @param userQuery Câu hỏi của người dùng
 * @param logs Lịch sử các phản ứng đã xảy ra trong phòng thí nghiệm
 * @returns Câu trả lời từ AI
 */
export async function sendMessageToAI(userQuery: string, logs: LogEntry[]) {

    // 1. Chuẩn bị Ngữ cảnh Log
    const logsContext = logs
        .filter(log => log.type === 'success' || log.type === 'failure')
        .slice(-15)
        .map(log => `[${log.type === 'success' ? 'Thành công' : 'Thất bại'}] ${log.message}`)
        .join("\n");

    const contextData = logsContext.length > 0
        ? logsContext
        : "Không có lịch sử thí nghiệm gần đây.";

    // 2. Chuẩn bị Ngữ cảnh Feedback
    const feedbackContext = await getFeedbackContext();

    // 3. Định nghĩa vai trò (System Instruction)
    const systemInstruction = `
        Bạn là "ChemXAI" - một Trợ lý Hóa học chuyên nghiệp và thân thiện, hoạt động như một AI Tutor trong phòng thí nghiệm ảo. Nhiệm vụ của bạn là giải thích các quy tắc, cơ chế phản ứng, và cung cấp thông tin Hóa học phổ thông.

        QUAN TRỌNG: Bạn PHẢI sử dụng cả "DỮ LIỆU NGỮ CẢNH USER" và "DỮ LIỆU PHẢN HỒI CỘNG ĐỒNG" để cải thiện và điều chỉnh câu trả lời.

        --- DỮ LIỆU NGỮ CẢNH USER (Lịch sử thí nghiệm của bạn) ---
        ${contextData}
        
        --- DỮ LIỆU PHẢN HỒI CỘNG ĐỒNG (Kiến thức đã học hỏi) ---
        ${feedbackContext}
        --- END CONTEXT ---
        
        - Hãy trả lời ngắn gọn, chính xác và chuyên nghiệp, sử dụng dữ liệu ngữ cảnh làm bằng chứng.
    `;

    // 4. Gọi Gemini API (Sử dụng model ổn định)
    if (!apiKey) {
        return "Chưa cấu hình VITE_GEMINI_API_KEY trong file .env.local.";
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: userQuery }] }],
                systemInstruction: { parts: [{ text: systemInstruction }] },
                tools: [{ "google_search": {} }],
            })
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error(`Lỗi Gemini API: Status ${response.status}`, errorBody);
            return `LỖI KẾT NỐI GEMINI: Vui lòng kiểm tra đã kích hoạt Generative Language API chưa. Status ${response.status}. Chi tiết lỗi đã được ghi vào console.`;
        }

        const result = await response.json();
        return result.candidates?.[0]?.content?.parts?.[0]?.text || "Xin lỗi, tôi không thể tìm thấy thông tin phù hợp trong lúc này.";

    } catch (error) {
        console.error("LỖI MẠNG CHUNG khi gọi Gemini:", error);
        return "LỖI MẠNG: Vui lòng kiểm tra kết nối Internet của bạn.";
    }
}