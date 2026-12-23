import React, { useState, useRef, useEffect, useMemo } from 'react';
import { LogEntry, ChatMessage, ChemicalCategory, User } from '../types';
import { CHEMICALS } from '../constants';
import { ElementChip } from './ElementChip';
import { sendMessageToAI } from '../services/geminiService';
import { 
  Search, History, TestTube, Bot, Send, LogOut, 
  MessageCircleQuestion, FlaskConical, X, MessageSquarePlus, Users, Sparkles, Globe 
} from 'lucide-react';

interface SidebarProps {
  logs: LogEntry[];
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  user: User | null;
  onLogout: () => void;
  onSendFeedback?: (content: string, userFeedback: string, source: 'log' | 'ai') => void;
}

type FilterCategory = ChemicalCategory | 'all' | 'non-metal & gas';

// Interface cho dữ liệu gộp từ API
interface GroupedFeedback {
  _id: string; // Tên phản ứng
  total: number;
  reviews: {
    userId: { username: string } | null;
    text: string;
    date: string;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({ logs, chatHistory, setChatHistory, user, onLogout, onSendFeedback }) => {
  const [activeTab, setActiveTab] = useState<'chemicals' | 'logs' | 'ai'>('chemicals');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  // State Modal Feedback (Gửi)
  const [feedbackModal, setFeedbackModal] = useState<{isOpen: boolean, content: string, source: 'log'|'ai'} | null>(null);
  const [feedbackText, setFeedbackText] = useState('');

  // State Modal Cộng đồng (Xem)
  const [showCommunity, setShowCommunity] = useState(false);
  const [communityData, setCommunityData] = useState<GroupedFeedback[]>([]);
  const [isLoadingCommunity, setIsLoadingCommunity] = useState(false);
  // State để mở rộng/thu gọn từng phản ứng trong list
  const [expandedReaction, setExpandedReaction] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'ai') chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, activeTab]);

  // --- LOGIC: Lấy dữ liệu gộp nhóm ---
  const fetchGroupedFeedbacks = async () => {
    setIsLoadingCommunity(true);
    setShowCommunity(true);
    try {
      const res = await fetch('/api/feedback/grouped');
      const data = await res.json();
      setCommunityData(data);
    } catch (error) {
      console.error("Lỗi tải cộng đồng:", error);
    } finally {
      setIsLoadingCommunity(false);
    }
  };

  // --- LOGIC SẮP XẾP CỘNG ĐỒNG DỰA TRÊN LOG USER ---
  const { relevantGroups, otherGroups } = useMemo(() => {
    if (!communityData.length) return { relevantGroups: [], otherGroups: [] };

    // 1. Lấy danh sách nội dung từ Log của user (đảo ngược để mới nhất lên đầu)
    const userLogContents = Array.from(new Set(
        [...logs].reverse().map(l => l.message)
    ));

    const relevant: GroupedFeedback[] = [];
    const others: GroupedFeedback[] = [];
    const usedIds = new Set<string>();

    // 2. Tìm các group trong cộng đồng trùng khớp với Log của user
    userLogContents.forEach(logContent => {
        const match = communityData.find(g => g._id === logContent);
        if (match && !usedIds.has(match._id)) {
            relevant.push(match);
            usedIds.add(match._id);
        }
    });

    // 3. Các group còn lại (Khám phá)
    communityData.forEach(g => {
        if (!usedIds.has(g._id)) {
            others.push(g);
        }
    });

    return { relevantGroups: relevant, otherGroups: others };
  }, [communityData, logs]);

  // --- LOGIC: Gửi Feedback ---
  const openFeedbackModal = (content: string, source: 'log' | 'ai') => {
    setFeedbackModal({ isOpen: true, content, source });
    setFeedbackText('');
  };

  const handleSubmitFeedback = () => {
    if (feedbackModal && onSendFeedback && feedbackText.trim()) {
      onSendFeedback(feedbackModal.content, feedbackText, feedbackModal.source);
      setFeedbackModal(null);
      setFeedbackText('');
      alert("Đã gửi góp ý!");
    }
  };

  // --- Logic Chat & Filter ---
  const handleSendMessage = async (text: string = aiInput) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: text };
    setChatHistory(prev => [...prev, userMsg]);
    setAiInput('');
    setIsAiLoading(true);
    const responseText = await sendMessageToAI(text, logs);
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
    setChatHistory(prev => [...prev, aiMsg]);
    setIsAiLoading(false);
  };

  const handleAskAIAboutLog = (logMessage: string) => {
    setActiveTab('ai');
    handleSendMessage(`Giải thích: "${logMessage}"`);
  };

  // --- HÀM CHUẨN HÓA MẠNH MẼ (ĐỂ TÌM KIẾM) ---
  const normalizeFormula = (str: string) => {
    if (typeof str !== 'string') return '';
    let normalized = str.toLowerCase();
    
    // 1. Thay thế các ký tự chỉ số dưới/trên unicode phổ biến bằng số ASCII thường
    normalized = normalized.replace(/[\u2080-\u2089\u00B9\u00B2\u00B3]/g, (match) => {
        const mappings: { [key: string]: string } = {
            '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5',
            '₆': '6', '₇': '7', '₈': '8', '₉': '9', '¹': '1', '²': '2', '³': '3'
        };
        return mappings[match] || '';
    });
    
    // 2. Loại bỏ các thẻ HTML chỉ số dưới/trên (nếu có trong dữ liệu gốc)
    normalized = normalized.replace(/<\/?(sub|sup|i|b|em|strong)>/g, '');

    // 3. Giữ lại chữ cái và số, loại bỏ mọi ký tự còn lại (khoảng trắng, dấu ngoặc, v.v.)
    normalized = normalized.replace(/[^a-z0-9]/g, '');

    return normalized;
  };

  // --- TÌM KIẾM VÀ LỌC ---
  const filteredChemicals = CHEMICALS.filter(c => {
    const term = searchTerm.toLowerCase();
    const normalizedTerm = normalizeFormula(term);

    const matchesNameOrSymbol = c.name.toLowerCase().includes(term) || 
                                c.symbol.toLowerCase().includes(term);
    
    // Chuẩn hóa công thức hóa học của chất trước khi so sánh
    const matchesFormula = c.formula && normalizeFormula(c.formula).includes(normalizedTerm);

    const matchesSearch = matchesNameOrSymbol || matchesFormula;
                          
    let matchesFilter = activeFilter === 'all' ? true : 
                        activeFilter === 'non-metal & gas' ? (c.category === 'non-metal' || c.category === 'gas' || c.state === 'gas') :
                        c.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // --- Xóa 'catalyst' khỏi danh sách ---
  const categories: FilterCategory[] = ['all', 'metal', 'non-metal & gas', 'oxide', 'acid', 'base', 'salt', 'liquid'];

  // Helper render 1 Group Feedback
  const renderFeedbackGroup = (group: GroupedFeedback) => (
    <div key={group._id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden mb-3">
       <button 
          onClick={() => setExpandedReaction(expandedReaction === group._id ? null : group._id)}
          className="w-full p-3 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
       >
          <div className="text-left flex-1 pr-2">
             <div className="text-sm font-semibold text-slate-800 break-words">{group._id}</div>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-bold whitespace-nowrap">{group.total} ý kiến</span>
          </div>
       </button>

       {expandedReaction === group._id && (
          <div className="border-t border-slate-100 divide-y divide-slate-50 max-h60 overflow-y-auto">
             {group.reviews.map((review, idx) => (
                <div key={idx} className="p-3 pl-4 animate-in fade-in">
                   <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-blue-600">{review.userId?.username || "Người dùng"}</span>
                      <span className="text-[10px] text-slate-400">{new Date(review.date).toLocaleDateString()}</span>
                   </div>
                   <p className="text-sm text-slate-600">{review.text}</p>
                </div>
             ))}
          </div>
       )}
    </div>
  );

  // --- HÀM PRE-RENDER CHUỖI AI (ĐÃ CẬP NHẬT: XỬ LÝ KÝ HIỆU CHỈ SỐ DƯỚI VÀ MŨI TÊN + XỬ LÝ XUỐNG DÒNG) ---
  const unicodeSubscripts: { [key: string]: string } = {
      '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', 
      '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
  };
  const unicodeSuperscripts: { [key: string]: string } = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', 
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺'
  };

  const toSubscript = (char: string) => unicodeSubscripts[char] || char;
  const toSuperscript = (char: string) => unicodeSuperscripts[char] || char;

  const preProcessAiText = (text: string) => {
    // 1. Chuẩn hóa Unicode cho tiếng Việt
    let processedText = text.normalize('NFC');
    
    // 2. Xử lý các lệnh LaTeX phức tạp, chuyển đổi thành ký tự Unicode/thường:
    processedText = processedText
        // Thay thế \rightarrow bằng mũi tên Unicode
        .replace(/\\rightarrow/g, ' → ') 
        // Thay thế \to bằng mũi tên Unicode
        .replace(/\\to\s?/g, ' → ')
        // Thay thế \xrightarrow{...} bằng mũi tên và điều kiện
        .replace(/\\xrightarrow{(.*?)}/g, (match, condition) => ` → (${condition.replace(/\\circ/g, '°')}) `)
        // Loại bỏ lệnh \text{} và \mathbf{}
        .replace(/\\text{/g, '') 
        .replace(/\\mathbf{/g, '') 
        // Thay thế \circ bằng ký hiệu nhiệt độ
        .replace(/\\circ/g, '°') 
        // Loại bỏ các dấu gạch chéo ngược (\) thừa (sau khi xử lý các lệnh)
        .replace(/\\/g, '') 
        // Loại bỏ các dấu $ (LaTeX delimiters)
        .replace(/\$/g, '');

    // 3. Xử lý Chỉ số trên (Superscript)
    // Tìm kiếm các mẫu: ^[Ký tự/Số] (Ví dụ: ^{2+}, ^- )
    processedText = processedText.replace(/\^([a-zA-Z0-9+-]+)/g, (match, content) => {
        // Chuyển đổi nội dung thành chỉ số trên Unicode
        const superscriptContent = Array.from(content).map(toSuperscript).join('');
        return superscriptContent;
    });
    
    // 4. Xử lý Chỉ số dưới (Subscript)
    // Tìm kiếm các mẫu: _[Số] (Ví dụ: O_2, H_2SO_4)
    processedText = processedText.replace(/_([0-9]+)/g, (match, number) => {
        // Chuyển đổi số thành chỉ số dưới Unicode
        const subscriptNumber = Array.from(number).map(toSubscript).join('');
        return subscriptNumber;
    });

    // 5. Loại bỏ dấu ngoặc nhọn thừa (sau khi xử lý lệnh)
    processedText = processedText
        .replace(/{/g, '')
        .replace(/}/g, '');

    // 6. Xử lý Markdown (BẮT BUỘC KHI DÙNG dangerouslySetInnerHTML)
    // Chuyển **bold** thành <strong>bold</strong>
    processedText = processedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // 7. Xử lý Xuống dòng và Căn chỉnh (Chèn <br><br> cho khoảng cách giữa các đoạn)
    // Thay thế ngắt dòng kép (\n\n) bằng <br><br> (tạo paragraph)
    processedText = processedText.replace(/(\r?\n\s*){2,}/g, '<br><br>');
    // Thay thế ngắt dòng đơn (\n) bằng <br> (xuống dòng đơn)
    processedText = processedText.replace(/(\r?\n)/g, '<br>');
    
    return processedText.trim();
  };


  return (
    <div className="w-96 bg-white border-l border-slate-200 shadow-xl flex flex-col h-full z-20 relative">
      
      {/* --- MODAL 1: GỬI FEEDBACK --- */}
      {feedbackModal && (
        <div className="absolute inset-0 bg-white/95 z-50 p-4 flex flex-col items-center justify-center animate-in fade-in">
           <div className="w-full max-w-sm bg-white border shadow-2xl rounded-xl p-4">
              <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-slate-700 flex items-center gap-2"><MessageSquarePlus size={20}/> Gửi Góp Ý</h3>
                 <button onClick={() => setFeedbackModal(null)}><X size={20} /></button>
              </div>
              <div className="mb-3 p-2 bg-slate-50 rounded text-xs truncate border">Về: {feedbackModal.content}</div>
              <textarea 
                className="w-full p-2 text-sm border rounded-lg mb-4 h-24 resize-none outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nhập ý kiến của bạn..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
              />
              <button onClick={handleSubmitFeedback} className="w-full py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">Gửi</button>
           </div>
        </div>
      )}

      {/* --- MODAL 2: CỘNG ĐỒNG (HIỂN THỊ FEEDBACK ĐÃ GỘP) --- */}
      {showCommunity && (
        <div className="absolute inset-0 bg-white z-40 flex flex-col animate-in slide-in-from-right">
           <div className="p-4 border-b bg-slate-50 flex justify-between items-center shadow-sm sticky top-0 z-10">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                 <Users size={20} className="text-blue-600"/> Cộng đồng
              </h3>
              <button onClick={() => setShowCommunity(false)} className="bg-slate-200 p-1 rounded-full hover:bg-slate-300"><X size={18}/></button>
           </div>
           
           <div className="flex-1 overflow-y-auto p-4 bg-slate-100">
              {isLoadingCommunity ? (
                 <div className="text-center text-slate-400 py-10">Đang tải dữ liệu...</div>
              ) : communityData.length === 0 ? (
                 <div className="text-center text-slate-400 py-10">Chưa có phản hồi nào từ cộng đồng.</div>
              ) : (
                 <>
                    {/* Phần 1: Liên quan đến Log của bạn */}
                    {relevantGroups.length > 0 && (
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3 px-1">
                                <Sparkles size={16} className="text-yellow-500" />
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phản ứng của bạn</h4>
                            </div>
                            {relevantGroups.map(renderFeedbackGroup)}
                        </div>
                    )}

                    {/* Phần 2: Khám phá thêm */}
                    {otherGroups.length > 0 && (
                        <div>
                             <div className="flex items-center gap-2 mb-3 px-1">
                                <Globe size={16} className="text-slate-400" />
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Khám phá thêm</h4>
                            </div>
                            {otherGroups.map(renderFeedbackGroup)}
                        </div>
                    )}
                 </>
              )}
           </div>
        </div>
      )}

      {/* HEADER */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white"><FlaskConical size={20} /></div>
            <div><h1 className="text-lg font-black text-slate-800 leading-none">CHEMILAB</h1></div>
         </div>
         {/* Hiển thị tên người dùng và nút Đăng xuất */}
         {user && (
           <div className="text-right">
             <div className="text-xs font-bold text-slate-700">{user.username}</div>
             <button onClick={onLogout} className="flex items-center gap-1 text-[10px] text-red-500 hover:text-red-700 hover:underline ml-auto">
               <LogOut size={10} /> Đăng xuất
             </button>
           </div>
         )}
      </div>

      {/* TABS & COMMUNITY BUTTON */}
      <div className="flex border-b border-slate-200 bg-white">
        <button 
          onClick={() => setActiveTab('chemicals')} 
          className={`flex-1 py-3 text-xs font-medium flex flex-col items-center justify-center gap-1 ${activeTab === 'chemicals' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <TestTube size={18} />
          <span>Kho</span>
        </button>
        <button 
          onClick={() => setActiveTab('logs')} 
          className={`flex-1 py-3 text-xs font-medium flex flex-col items-center justify-center gap-1 ${activeTab === 'logs' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <History size={18} />
          <span>Nhật ký</span>
        </button>
        <button 
          onClick={() => setActiveTab('ai')} 
          className={`flex-1 py-3 text-xs font-medium flex flex-col items-center justify-center gap-1 ${activeTab === 'ai' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Bot size={18} />
          <span>Trợ lý</span>
        </button>
        <button 
          onClick={fetchGroupedFeedbacks} 
          className="flex-1 py-3 text-xs font-medium text-slate-500 hover:bg-slate-50 flex flex-col items-center justify-center gap-1" 
          title="Xem cộng đồng"
        >
           <Users size={18} />
           <span>Cộng đồng</span>
        </button>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto bg-slate-50/30 p-4">
        {activeTab === 'chemicals' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 justify-start">
               {categories.map(cat => (
                 <button key={cat} onClick={() => setActiveFilter(cat)} className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider ${activeFilter === cat ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>{cat}</button>
               ))}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {filteredChemicals.map(chem => <ElementChip key={chem.id} data={chem} showName={true} />)}
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="space-y-3">
            {logs.slice().reverse().map(log => (
              <div key={log.id} className={`p-3 border-l-4 rounded bg-white shadow-sm ${log.type === 'success' ? 'border-green-500' : log.type === 'failure' ? 'border-red-500' : 'border-blue-500'}`}>
                 <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-bold uppercase ${log.type === 'success' ? 'text-green-700' : log.type === 'failure' ? 'text-red-600' : 'text-slate-500'}`}>{log.type}</span>
                    <button onClick={() => handleAskAIAboutLog(log.message)} className="text-[10px] flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-0.5 rounded hover:bg-blue-100"><MessageCircleQuestion size={12} /> Hỏi AI</button>
                 </div>
                 <p className="text-sm text-slate-800 font-medium mb-2">{log.message}</p>
                 <div className="flex justify-end pt-2 border-t border-slate-100">
                    <button onClick={() => openFeedbackModal(log.message, 'log')} className="text-xs flex items-center gap-1 text-slate-500 hover:text-blue-600 px-2 py-1 rounded bg-slate-50 border border-slate-100">
                      <MessageSquarePlus size={14} /> Góp ý
                    </button>
                 </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-4">
             {chatHistory.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {/* ĐÃ SỬA: Bỏ class font-sans vì nó đã được ép vào Body trong index.html */}
                  <div className={`max-w-[85%] px-3 py-2 text-sm rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200'}`}>
                      {/* FIX: Sử dụng dangerouslySetInnerHTML và xóa whitespace-pre-wrap */}
                      <p 
                        // Xóa whitespace-pre-wrap vì chúng ta đang dùng <br> để xuống dòng
                        dangerouslySetInnerHTML={{ __html: preProcessAiText(msg.text) }} 
                      />
                      {msg.role === 'model' && (
                        <div className="flex justify-end mt-2 pt-2 border-t border-slate-100">
                           <button onClick={() => openFeedbackModal(msg.text, 'ai')} className="text-[10px] flex items-center gap-1 text-slate-400 hover:text-blue-600"><MessageSquarePlus size={12} /> Phản hồi</button>
                        </div>
                      )}
                  </div>
                </div>
             ))}
             {isAiLoading && <div className="text-xs text-slate-400 animate-pulse">ChemXAI đang suy nghĩ...</div>}
             <div ref={chatEndRef} />
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
          {activeTab === 'ai' ? (
              <div className="flex gap-2">
                <input type="text" placeholder="Hỏi AI..." value={aiInput} onChange={(e) => setAiInput(e.target.value)} disabled={isAiLoading} className="flex-1 px-4 py-2 bg-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                <button onClick={() => handleSendMessage()} disabled={isAiLoading} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Send size={18} /></button>
              </div>
          ) : (
            <div className="relative">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          )}
      </div>
    </div>
  );
};