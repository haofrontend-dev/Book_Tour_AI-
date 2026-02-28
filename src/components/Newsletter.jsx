import React from 'react';

const Newsletter = () => {
    return (
        <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-24">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
                    </div>
                    <div className="relative z-10 mx-auto max-w-2xl">
                        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Bạn đã sẵn sàng cho kỳ nghỉ?</h2>
                        <p className="mt-4 text-lg text-blue-100">Đăng ký nhận tin để không bỏ lỡ các ưu đãi tour Nha Trang hot nhất mùa hè này.</p>
                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                            <input className="h-12 w-full rounded-xl border-none bg-white/10 px-4 text-white placeholder-blue-200 backdrop-blur-sm focus:ring-2 focus:ring-white/50 sm:w-80" placeholder="Nhập email của bạn" type="email" />
                            <button className="h-12 w-full rounded-xl bg-white px-8 font-bold text-primary transition-colors hover:bg-blue-50 sm:w-auto">
                                Đăng ký ngay
                            </button>
                        </div>
                        <p className="mt-4 text-xs text-blue-200">Chúng tôi cam kết bảo mật thông tin của bạn.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
