import React, { useState, useEffect, useRef } from 'react';

const ChatDemo = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'bot',
            text: 'Xin chào! 👋 Tôi là trợ lý ảo AI của Nha Trang Tour. Tôi có thể giúp bạn tìm tour đảo, đặt phòng khách sạn hoặc kiểm tra thông tin thời tiết. Bạn cần hỗ trợ gì không?',
            timestamp: '09:41'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSendMessage = (text) => {
        if (!text.trim()) return;

        // Add user message
        const newUserMsg = {
            id: Date.now(),
            sender: 'user',
            text: text,
            timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate bot delay and response
        setTimeout(() => {
            let botResponseText = "Cảm ơn bạn đã câu hỏi. Nhân viên tư vấn sẽ sớm liên hệ lại với bạn để giải đáp chi tiết nhất!";

            if (text.toLowerCase().includes('hủy')) {
                botResponseText = (
                    <div>
                        <p className="font-bold mb-2 text-primary">Chính sách hủy vé:</p>
                        <ul className="list-disc pl-4 space-y-1 mb-3">
                            <li>Hủy trước <strong>24h</strong>: Hoàn tiền 100%.</li>
                            <li>Hủy trước <strong>12h</strong>: Hoàn tiền 50%.</li>
                            <li>Hủy sau 12h hoặc không đến: Không hoàn tiền.</li>
                        </ul>
                        <p className="text-slate-500 text-xs italic">Lưu ý: Thời gian tính theo giờ khởi hành của tour.</p>
                    </div>
                );
            } else if (text.toLowerCase().includes('giá') || text.toLowerCase().includes('tour')) {
                botResponseText = "Hiện tại bên mình đang có ưu đãi giảm 20% cho tour 3 đảo VIP. Bạn muốn xem chi tiết lịch trình không?";
            }

            const newBotMsg = {
                id: Date.now() + 1,
                sender: 'bot',
                text: botResponseText,
                timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, newBotMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const suggestions = [
        "🏝 Tour 3 Đảo VIP",
        "🚗 Xe đưa đón sân bay",
        "🌦 Thời tiết hôm nay"
    ];

    return (
        <div className="bg-white dark:bg-[#1a2632] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col h-[650px]">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-gradient-to-r from-blue-50/50 to-white dark:from-slate-800 dark:to-slate-800">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
                            <span className="material-symbols-outlined text-primary">smart_toy</span>
                        </div>
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
                    </div>
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-bold text-base">Trợ lý ảo Nha Trang</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-xs flex items-center gap-1">
                            <span className="material-symbols-outlined text-[12px] text-primary">bolt</span>
                            Trả lời ngay lập tức
                        </p>
                    </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50 dark:bg-[#131d26]">
                <div className="flex justify-center">
                    <span className="text-xs font-medium text-slate-400 bg-slate-200/50 dark:bg-slate-700/50 px-3 py-1 rounded-full">Hôm nay</span>
                </div>

                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center ${msg.sender === 'user' ? 'bg-slate-200' : 'bg-primary/10'}`}>
                            <span className={`material-symbols-outlined text-base ${msg.sender === 'user' ? 'text-slate-500' : 'text-primary'}`}>
                                {msg.sender === 'user' ? 'person' : 'smart_toy'}
                            </span>
                        </div>
                        <div className={`flex flex-col gap-1 max-w-[85%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                            <span className={`text-xs text-slate-500 ${msg.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                                {msg.sender === 'user' ? 'Bạn' : 'Trợ lý AI'} • {msg.timestamp}
                            </span>
                            <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.sender === 'user'
                                    ? 'bg-primary text-white rounded-br-none shadow-blue-500/10'
                                    : 'bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'
                                }`}>
                                {typeof msg.text === 'string' ? <p>{msg.text}</p> : msg.text}
                            </div>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex items-end gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                            <span className="material-symbols-outlined text-base text-primary">smart_toy</span>
                        </div>
                        <div className="bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-700 p-4 rounded-2xl rounded-bl-none shadow-sm">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <div className="bg-slate-50 dark:bg-[#131d26] px-4 pb-2 pt-2">
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {suggestions.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => handleSendMessage(s)}
                            className="bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-primary dark:text-blue-300 text-xs md:text-sm font-medium py-1.5 px-3 rounded-lg border border-blue-100 dark:border-blue-800 transition-colors"
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-[#1a2632] border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-[#131d26] rounded-xl p-2 border border-slate-200 dark:border-slate-600 focus-within:border-primary transition-colors">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-full hover:bg-blue-50 dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                    </button>
                    <input
                        className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white text-sm placeholder:text-slate-400"
                        placeholder="Nhập tin nhắn..."
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                    />
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-full hover:bg-blue-50 dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px] fill-1">sentiment_satisfied</span>
                    </button>
                    <button
                        onClick={() => handleSendMessage(inputValue)}
                        className="p-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors shadow-sm"
                    >
                        <span className="material-symbols-outlined text-[20px]">send</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatDemo;
