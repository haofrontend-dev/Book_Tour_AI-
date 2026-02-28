import React, { useState } from 'react';

const BookingForm = ({ price = 0, oldPrice = 0 }) => {
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);

    const total = adults * price + children * (price * 0.7);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    return (
        <div className="sticky top-24 space-y-4">
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 dark:bg-[#151f2a] dark:ring-slate-800">
                {/* Price Header */}
                <div className="bg-gradient-to-r from-primary to-blue-600 px-6 py-4 text-white">
                    <p className="text-sm font-medium opacity-90">Giá tốt nhất hôm nay</p>
                    <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-3xl font-bold">{formatCurrency(price)}</span>
                        {oldPrice > 0 && (
                            <span className="text-sm text-blue-100 line-through">{formatCurrency(oldPrice)}</span>
                        )}
                    </div>
                </div>

                {/* Booking Form */}
                <div className="p-6">
                    <div className="space-y-5">
                        {/* Date Picker */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">
                                Chọn ngày khởi hành
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <span className="material-symbols-outlined text-slate-400">calendar_month</span>
                                </div>
                                <input
                                    type="date"
                                    className="focus:ring-primary block w-full rounded-lg border-0 bg-slate-50 py-2.5 pl-10 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset dark:bg-slate-800 dark:text-white dark:ring-slate-700 sm:text-sm sm:leading-6"
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                        </div>

                        {/* Guest Counter */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Số lượng khách</label>
                            <div className="space-y-3">
                                {/* Adults */}
                                <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Người lớn</p>
                                        <p className="text-xs text-slate-500">&gt; 1m3</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setAdults(Math.max(1, adults - 1))}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                                        >
                                            <span className="material-symbols-outlined text-sm">remove</span>
                                        </button>
                                        <span className="w-4 text-center text-sm font-medium text-slate-900 dark:text-white">{adults}</span>
                                        <button
                                            onClick={() => setAdults(adults + 1)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                                        >
                                            <span className="material-symbols-outlined text-sm">add</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Children */}
                                <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Trẻ em</p>
                                        <p className="text-xs text-slate-500">1m - 1m3 (70%)</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setChildren(Math.max(0, children - 1))}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                                        >
                                            <span className="material-symbols-outlined text-sm">remove</span>
                                        </button>
                                        <span className="w-4 text-center text-sm font-medium text-slate-900 dark:text-white">{children}</span>
                                        <button
                                            onClick={() => setChildren(children + 1)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                                        >
                                            <span className="material-symbols-outlined text-sm">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Total & CTA */}
                        <div className="border-t border-slate-200 pt-4 dark:border-slate-700">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Tạm tính:</span>
                                <span className="text-xl font-bold text-primary">{formatCurrency(total)}</span>
                            </div>
                            <button className="bg-primary hover:bg-blue-600 focus:ring-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98]">
                                Đặt ngay
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                            <p className="mt-3 text-center text-xs text-slate-500">
                                Không cần thanh toán ngay • Xác nhận tức thì
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Support Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-700 dark:bg-[#151f2a]">
                <p className="mb-2 text-sm font-medium text-slate-900 dark:text-white">Cần hỗ trợ tư vấn?</p>
                <a
                    href="tel:0912345678"
                    className="text-primary flex items-center justify-center gap-2 text-lg font-bold hover:underline"
                >
                    <span className="material-symbols-outlined">call</span>
                    0912 345 678
                </a>
            </div>
        </div>
    );
};

export default BookingForm;
