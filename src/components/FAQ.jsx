import React, { useState } from 'react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className={`border rounded-lg transition-colors duration-200 ${isOpen ? 'border-primary/30 bg-blue-50/30 dark:bg-slate-800/50' : 'border-slate-100 dark:border-slate-700 hover:border-primary/30'}`}>
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-4 text-left"
            >
                <span className={`text-sm font-medium ${isOpen ? 'text-primary font-bold' : 'text-slate-700 dark:text-slate-200'}`}>
                    {question}
                </span>
                <span className={`material-symbols-outlined text-sm transition-transform duration-200 ${isOpen ? 'text-primary rotate-180' : 'text-slate-400'}`}>
                    expand_more
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="px-4 pb-4 pt-0 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-dashed border-slate-200 dark:border-slate-700 mt-0 pt-3 mx-4">
                    {answer}
                </div>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Làm sao để đặt tour trực tuyến?",
            answer: 'Bạn có thể chọn tour mong muốn trên trang chủ, chọn ngày đi và số lượng người, sau đó nhấn nút "Đặt ngay". Hệ thống sẽ hướng dẫn bạn thanh toán qua thẻ hoặc chuyển khoản.'
        },
        {
            question: "Trẻ em có được miễn phí không?",
            answer: "Trẻ em dưới 1 mét thường được miễn phí vé. Trẻ em từ 1m đến 1m3 tính 70% giá vé người lớn. Trẻ em cao trên 1m3 tính như người lớn. Vui lòng xem chi tiết trong từng tour."
        },
        {
            question: "Tôi có thể thay đổi ngày đi sau khi đặt?",
            answer: "Có, bạn có thể thay đổi ngày đi miễn phí nếu thông báo trước 48 giờ. Trong vòng 24-48 giờ có thể áp dụng phí đổi ngày tùy thuộc vào chính sách của từng tour."
        },
        {
            question: "Tour có bao gồm ăn trưa không?",
            answer: "Đa số các tour trong ngày (như Tour 3 Đảo, Tour Hang Rái) đều đã bao gồm ăn trưa với thực đơn hải sản hoặc cơm Việt Nam. Bạn có thể kiểm tra mục 'Bao gồm' trong chi tiết tour."
        }
    ];

    return (
        <div className="bg-white dark:bg-[#1a2632] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">help</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Câu hỏi thường gặp</h3>
            </div>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <FAQItem
                        key={index}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openIndex === index}
                        onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    />
                ))}
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
                <a href="#" className="text-primary text-sm font-bold hover:underline">Xem tất cả câu hỏi</a>
            </div>
        </div>
    );
};

export default FAQ;
