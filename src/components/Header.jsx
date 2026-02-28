import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#e7edf3] bg-white/90 backdrop-blur-md px-4 py-3 dark:border-gray-800 dark:bg-background-dark/90">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-3xl">travel_explore</span>
                    </div>
                    <div className="hidden flex-col sm:flex">
                        <h1 className="text-xl font-black leading-tight tracking-tight text-primary">Nha Trang Tourist</h1>
                        <span className="text-xs font-medium text-text-muted">Trải nghiệm trọn vẹn</span>
                    </div>
                </div>
                <nav className="hidden items-center gap-8 lg:flex">
                    <Link to="/" className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark">Trang chủ</Link>
                    <Link to="/tours" className="text-sm font-medium text-text-main transition-colors hover:text-primary">Tour du lịch</Link>
                    <a className="text-sm font-medium text-text-main transition-colors hover:text-primary" href="#">Khách sạn</a>
                    <a className="text-sm font-medium text-text-main transition-colors hover:text-primary" href="#">Combo tiết kiệm</a>
                    <Link to="/support" className="text-sm font-medium text-text-main transition-colors hover:text-primary">Hỗ trợ</Link>
                </nav>
                <div className="flex items-center gap-3">
                    <button className="hidden items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary/20 md:flex">
                        <span className="material-symbols-outlined text-[20px]">call</span>
                        <span className="whitespace-nowrap">1900 1234</span>
                    </button>
                    <button className="flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105 hover:bg-primary-dark active:scale-95">
                        Đặt ngay
                    </button>
                    {/* Mobile Menu Button */}
                    <button className="flex items-center justify-center rounded-lg p-2 text-text-main hover:bg-slate-100 lg:hidden">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
