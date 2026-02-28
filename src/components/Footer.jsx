import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 pt-16 pb-8 dark:bg-background-dark dark:border-gray-800">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-primary">
                            <span className="material-symbols-outlined text-3xl">travel_explore</span>
                            <span className="text-xl font-black tracking-tight">Nha Trang Tourist</span>
                        </div>
                        <p className="text-sm text-text-muted leading-relaxed">
                            Công ty du lịch hàng đầu tại Nha Trang. Chuyên tổ chức tour đảo, đặt phòng khách sạn, vé máy bay và cho thuê xe du lịch.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-text-muted transition-colors hover:bg-primary hover:text-white dark:bg-gray-800" href="#">
                                <span className="material-symbols-outlined text-lg">public</span>
                            </a>
                            <a className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-text-muted transition-colors hover:bg-primary hover:text-white dark:bg-gray-800" href="#">
                                <span className="material-symbols-outlined text-lg">share</span>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">Về công ty</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Giới thiệu</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Tuyển dụng</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Đối tác</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Liên hệ</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">Hỗ trợ khách hàng</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Chính sách bảo mật</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Điều khoản dịch vụ</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Hướng dẫn đặt tour</a></li>
                            <li><a className="text-sm text-text-muted hover:text-primary" href="#">Chính sách hoàn hủy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">Liên hệ</h4>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3 text-sm text-text-muted">
                                <span className="material-symbols-outlined shrink-0 text-lg text-primary">location_on</span>
                                <span>78 Tuệ Tĩnh, Lộc Thọ, Nha Trang, Khánh Hòa</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-text-muted">
                                <span className="material-symbols-outlined shrink-0 text-lg text-primary">phone</span>
                                <span>0987 654 321</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-text-muted">
                                <span className="material-symbols-outlined shrink-0 text-lg text-primary">mail</span>
                                <span>booking@nhatrangtourist.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-100 pt-8 text-center dark:border-gray-800">
                    <p className="text-sm text-text-muted">© 2024 Nha Trang Tourist. All rights reserved. Designed for demo purposes.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
