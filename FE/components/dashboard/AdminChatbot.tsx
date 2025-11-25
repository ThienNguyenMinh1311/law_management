import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, Eraser } from 'lucide-react';
import { Button } from '../ui/Button';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export const AdminChatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Xin chào Admin. Tôi là trợ lý ảo của LexGuard. \n\nTôi có thể giúp ông/bà tra cứu thông tin hồ sơ nhân viên, hiệu suất làm việc hoặc lịch sử vụ án. \n\nVí dụ: "Thông tin của luật sư Nguyễn Văn A" hoặc "Ai đang phụ trách vụ án Dân sự?"',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleClearChat = () => {
    setMessages([{
        id: Date.now().toString(),
        sender: 'bot',
        text: 'Đã xóa lịch sử trò chuyện. Tôi có thể giúp gì cho ông/bà?',
        timestamp: new Date()
    }]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    // Mock AI Response logic
    setTimeout(() => {
        let responseText = "Tôi xin lỗi, tôi chưa tìm thấy thông tin phù hợp trong cơ sở dữ liệu. Vui lòng thử lại với tên cụ thể.";
        const lowerInput = userMsg.text.toLowerCase();

        // Simple keyword matching for demo purposes
        if (lowerInput.includes('nguyễn văn a') || lowerInput.includes('a nguyễn') || lowerInput.includes('luật sư a')) {
            responseText = "**Hồ sơ nhân viên: Nguyễn Văn A**\n\n- **Chức vụ:** Luật sư cao cấp\n- **Trạng thái:** Đang hoạt động\n- **Liên hệ:** a.nguyen@lexguard.com | 0901234567\n- **Workspace:** Hình sự, Dân sự\n- **Hiệu suất tháng này:** 95% (Đã xử lý 12 vụ việc)\n- **Đánh giá:** Nhân sự chủ chốt, có kinh nghiệm dày dặn trong tố tụng hình sự.";
        } else if (lowerInput.includes('trần thị b') || lowerInput.includes('b trần')) {
            responseText = "**Hồ sơ nhân viên: Trần Thị B**\n\n- **Chức vụ:** Chuyên viên pháp lý\n- **Trạng thái:** Đang hoạt động\n- **Liên hệ:** b.tran@lexguard.com | 0909876543\n- **Workspace:** Hành chính\n- **Hiệu suất tháng này:** 88%\n- **Ghi chú:** Đang hỗ trợ soạn thảo hồ sơ cho vụ án đất đai tại Quận 1.";
        } else if (lowerInput.includes('lê hoàng c') || lowerInput.includes('c lê')) {
            responseText = "**Hồ sơ nhân viên: Lê Hoàng C**\n\n- **Chức vụ:** Thực tập sinh\n- **Trạng thái:** Tạm khóa (Nghỉ phép)\n- **Liên hệ:** c.le@lexguard.com\n- **Workspace:** Chưa phân công.";
        } else if (lowerInput.includes('bao nhiêu') || lowerInput.includes('tổng số')) {
             responseText = "Hiện tại hệ thống LexGuard đang quản lý tổng cộng **3 nhân sự**:\n\n1. Nguyễn Văn A (Luật sư cao cấp)\n2. Trần Thị B (Chuyên viên pháp lý)\n3. Lê Hoàng C (Thực tập sinh)\n\nÔng/bà muốn xem chi tiết ai?";
        } else if (lowerInput.includes('xin chào') || lowerInput.includes('hi')) {
            responseText = "Xin chào! Chúc ông/bà một ngày làm việc hiệu quả. Cần tôi tra cứu thông tin gì không?";
        } else if (lowerInput.includes('cảm ơn')) {
            responseText = "Không có chi! Rất hân hạnh được hỗ trợ.";
        }

        const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            text: responseText,
            timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botMsg]);
        setIsThinking(false);
    }, 1200); // Simulate processing delay
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Chat Header */}
        <div className="bg-brand-50/50 p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-brand-600 to-brand-800 rounded-lg shadow-sm">
                    <Sparkles className="text-gold-500 w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-brand-900">Trợ lý Quản trị LexGuard</h3>
                    <p className="text-xs text-brand-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Online • Sẵn sàng hỗ trợ
                    </p>
                </div>
            </div>
            <button 
                onClick={handleClearChat}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Xóa cuộc trò chuyện"
            >
                <Eraser size={18} />
            </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/30">
            {messages.map((msg) => (
                <div 
                    key={msg.id} 
                    className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm
                        ${msg.sender === 'user' 
                            ? 'bg-brand-100 text-brand-700' 
                            : 'bg-white border border-gray-200 text-gold-600'
                        }`}
                    >
                        {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>

                    {/* Bubble */}
                    <div className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-sm
                        ${msg.sender === 'user' 
                            ? 'bg-brand-600 text-white rounded-tr-none' 
                            : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                        }`}
                    >
                        {msg.text.split('\n').map((line, i) => (
                            <p key={i} className={`min-h-[1rem] ${line.startsWith('-') ? 'ml-4' : ''}`}>
                                {line.split('**').map((part, index) => 
                                    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                                )}
                            </p>
                        ))}
                        <div className={`text-[10px] mt-2 opacity-70 ${msg.sender === 'user' ? 'text-brand-100' : 'text-gray-400'}`}>
                            {msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                </div>
            ))}

            {isThinking && (
                 <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gold-600 flex items-center justify-center shadow-sm">
                        <Bot size={16} />
                    </div>
                    <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                        <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></span>
                    </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
            <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Nhập câu hỏi về nhân sự..."
                    className="w-full pl-5 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 transition-all text-sm"
                    disabled={isThinking}
                />
                <Button 
                    type="submit" 
                    disabled={!inputValue.trim() || isThinking}
                    className={`absolute right-1.5 top-1.5 bottom-1.5 !px-3 !h-auto !rounded-lg ${
                        !inputValue.trim() || isThinking ? 'bg-gray-300 shadow-none' : 'bg-brand-600 hover:bg-brand-700'
                    }`}
                >
                   {isThinking ? <RefreshCw className="animate-spin w-4 h-4" /> : <Send className="w-4 h-4" />}
                </Button>
            </form>
            <p className="text-center text-xs text-gray-400 mt-2">
                AI có thể đưa ra thông tin không chính xác. Vui lòng kiểm tra lại với hồ sơ gốc.
            </p>
        </div>
    </div>
  );
};
