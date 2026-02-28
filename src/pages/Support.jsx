import React from 'react';
import ChatDemo from '../components/ChatDemo';
import FAQ from '../components/FAQ';

const Support = () => {
    return (
        <div className="flex-grow bg-background-light dark:bg-background-dark">
            {/* Hero Section */}
            <div className="relative w-full bg-slate-900">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUN5K9YAcxrNw1m43yq3WXezgJuYLczL1G3Z8JkcS0q7QwfPqxVjg3wGXfwudDteuDoEyXhpqtjfxXI2mleyLZKhq1uAoSlA__WSQjTIOYSCYqmN1ynf03Wlb_LPFccUexqd2Y2Bb_bwR9eBXNWyVXJtPFYw-84AA-XZaaXtz3dKBqjtoGhcrFol9KYZtKICOgMR1lDjO1hCtZyy77h-oU_SsVB1x7gZh555-y5qdruZ3WZn-XfEFjShsSozYajYT7wwyuW8RM_g")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background-light dark:to-background-dark"></div>
                <div className="relative layout-container flex flex-col items-center justify-center pt-16 pb-24 px-4 md:px-10">
                    <div className="text-center max-w-3xl flex flex-col gap-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm w-fit mx-auto">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                            <span className="text-xs font-medium text-white">Hỗ trợ trực tuyến 24/7</span>
                        </div>
                        <h1 className="text-white text-3xl md:text-5xl font-black leading-tight tracking-[-0.02em]">
                            Trung tâm hỗ trợ khách hàng
                        </h1>
                        <p className="text-slate-200 text-base md:text-lg font-light max-w-xl mx-auto">
                            Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn về chuyến đi Nha Trang.
                        </p>
                        {/* Search Bar */}
                        <div className="mt-6 w-full max-w-lg mx-auto">
                            <label className="flex w-full items-center h-14 bg-white dark:bg-[#1a2632] rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden group focus-within:ring-2 ring-primary/50 transition-all">
                                <div className="pl-4 pr-3 text-slate-400">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input
                                    className="w-full h-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 text-sm md:text-base"
                                    placeholder="Tìm kiếm câu hỏi (ví dụ: Hủy tour, hoàn tiền...)"
                                />
                                <button className="mr-1.5 h-11 px-6 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-lg transition-colors">
                                    Tìm
                                </button>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Layout */}
            <div className="relative -mt-16 px-4 md:px-10 pb-20 max-w-[1440px] mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: AI Chat Interface (Span 7) */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <ChatDemo />
                    </div>

                    {/* Right Column: Info & FAQ (Span 5) */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        {/* Contact Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                            {/* Hotline */}
                            <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow group cursor-pointer relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                                <div className="flex flex-col gap-3 relative z-10">
                                    <div className="w-10 h-10 rounded-full bg-accent/20 text-yellow-700 dark:text-yellow-500 flex items-center justify-center">
                                        <span className="material-symbols-outlined">call</span>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Hotline 24/7</p>
                                        <p className="text-slate-900 dark:text-white text-lg font-bold">1900 6868</p>
                                    </div>
                                </div>
                            </div>
                            {/* Zalo */}
                            <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow group cursor-pointer relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                                <div className="flex flex-col gap-3 relative z-10">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                        <span className="material-symbols-outlined">chat</span>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Chat Zalo</p>
                                        <p className="text-slate-900 dark:text-white text-lg font-bold">098 123 4567</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Email Support */}
                        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6 text-white shadow-lg shadow-blue-500/30 flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-xs font-medium uppercase tracking-wider mb-1">Email Hỗ Trợ</p>
                                <p className="text-white text-lg font-bold">support@nhatrangtour.vn</p>
                            </div>
                            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                        </div>

                        {/* FAQ Section */}
                        <FAQ />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
