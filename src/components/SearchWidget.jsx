import React from 'react';

const SearchWidget = () => {
    return (
        <div className="relative z-20 mx-auto -mt-16 w-full max-w-5xl px-4 sm:px-6">
            <div className="rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 dark:bg-background-dark dark:shadow-none dark:ring-gray-800">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                    <div className="flex-1 space-y-2">
                        <label className="text-xs font-bold uppercase text-text-muted">Ngày khởi hành</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center text-text-muted">
                                <span className="material-symbols-outlined">calendar_month</span>
                            </div>
                            <input className="w-full rounded-xl border-none bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-text-main shadow-sm focus:ring-2 focus:ring-primary dark:bg-gray-800" placeholder="Chọn ngày" type="date" />
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <label className="text-xs font-bold uppercase text-text-muted">Loại Tour</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center text-text-muted">
                                <span className="material-symbols-outlined">tour</span>
                            </div>
                            <select className="w-full cursor-pointer appearance-none rounded-xl border-none bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-text-main shadow-sm focus:ring-2 focus:ring-primary dark:bg-gray-800">
                                <option>Tất cả các tour</option>
                                <option>Tour 3 Đảo VIP</option>
                                <option>Tour Lặn Biển</option>
                                <option>City Tour Nha Trang</option>
                                <option>VinWonders Trọn Gói</option>
                            </select>
                            <div className="absolute inset-y-0 right-3 flex items-center text-text-muted pointer-events-none">
                                <span className="material-symbols-outlined">expand_more</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <label className="text-xs font-bold uppercase text-text-muted">Số khách</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center text-text-muted">
                                <span className="material-symbols-outlined">group</span>
                            </div>
                            <input className="w-full rounded-xl border-none bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-text-main shadow-sm focus:ring-2 focus:ring-primary dark:bg-gray-800" min="1" placeholder="Số người" type="number" />
                        </div>
                    </div>
                    <div className="w-full lg:w-auto">
                        <button className="flex h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl active:scale-95 lg:w-auto">
                            <span className="material-symbols-outlined">search</span>
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchWidget;
