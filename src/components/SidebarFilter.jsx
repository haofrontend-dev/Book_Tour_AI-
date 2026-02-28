import React from 'react';

const SidebarFilter = () => {
    return (
        <aside className="w-full shrink-0 space-y-6 lg:w-1/4">
            {/* Filter Box */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bộ lọc tìm kiếm</h3>
                    <button className="text-xs font-medium text-primary hover:underline">Đặt lại</button>
                </div>

                {/* Sort Mobile Only - Keeping structure similar to reference but simplified for React logic later if needed */}
                <div className="mb-6 lg:hidden">
                    <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-slate-200">Sắp xếp theo</label>
                    <div className="relative">
                        <select className="focus:border-primary focus:ring-primary w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:ring-1 dark:border-slate-600 dark:bg-slate-700 dark:text-white">
                            <option>Phổ biến nhất</option>
                            <option>Giá thấp đến cao</option>
                            <option>Giá cao đến thấp</option>
                            <option>Đánh giá cao nhất</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                            <span className="material-symbols-outlined text-base">expand_more</span>
                        </div>
                    </div>
                </div>

                <hr className="my-4 border-slate-100 dark:border-slate-700" />

                {/* Price Range */}
                <div className="mb-6">
                    <label className="mb-3 block text-sm font-medium text-slate-900 dark:text-slate-200">Khoảng giá</label>
                    <div className="space-y-4">
                        {/* Visual Slider Representation */}
                        <div className="relative h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-600">
                            <div className="absolute left-[10%] right-[30%] h-full rounded-full bg-primary"></div>
                            <div className="border-primary absolute left-[10%] top-1/2 -mt-2 h-4 w-4 cursor-pointer rounded-full border-2 bg-white shadow transition-transform hover:scale-110"></div>
                            <div className="border-primary absolute right-[30%] top-1/2 -mt-2 h-4 w-4 cursor-pointer rounded-full border-2 bg-white shadow transition-transform hover:scale-110"></div>
                        </div>
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>500k</span>
                            <span>5.000k</span>
                        </div>
                    </div>
                </div>

                <hr className="my-4 border-slate-100 dark:border-slate-700" />

                {/* Duration Filter */}
                <div className="mb-6">
                    <label className="mb-3 block text-sm font-medium text-slate-900 dark:text-slate-200">Thời gian</label>
                    <div className="space-y-2">
                        {[
                            { label: 'Trong ngày', checked: false },
                            { label: '2 ngày 1 đêm', checked: true },
                            { label: '3 ngày 2 đêm', checked: false },
                        ].map((item, index) => (
                            <label key={index} className="group flex cursor-pointer items-center gap-3">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        defaultChecked={item.checked}
                                        className="checked:bg-primary checked:border-primary peer h-4 w-4 cursor-pointer appearance-none rounded border border-slate-300 transition-all dark:border-slate-600"
                                    />
                                    <span className="material-symbols-outlined absolute left-1/2 top-1/2 text-[10px] font-bold text-white opacity-0 -translate-x-1/2 -translate-y-1/2 peer-checked:opacity-100">
                                        check
                                    </span>
                                </div>
                                <span className="group-hover:text-primary text-sm text-slate-600 transition-colors dark:text-slate-300">
                                    {item.label}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                <hr className="my-4 border-slate-100 dark:border-slate-700" />

                {/* Type Filter */}
                <div>
                    <label className="mb-3 block text-sm font-medium text-slate-900 dark:text-slate-200">Loại hình</label>
                    <div className="space-y-2">
                        {[
                            { label: 'Tour đảo', checked: true },
                            { label: 'Lặn biển', checked: false },
                            { label: 'City tour', checked: false },
                            { label: 'VinWonders', checked: false },
                        ].map((item, index) => (
                            <label key={index} className="group flex cursor-pointer items-center gap-3">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        defaultChecked={item.checked}
                                        className="checked:bg-primary checked:border-primary peer h-4 w-4 cursor-pointer appearance-none rounded border border-slate-300 transition-all dark:border-slate-600"
                                    />
                                    <span className="material-symbols-outlined absolute left-1/2 top-1/2 text-[10px] font-bold text-white opacity-0 -translate-x-1/2 -translate-y-1/2 peer-checked:opacity-100">
                                        check
                                    </span>
                                </div>
                                <span className="group-hover:text-primary text-sm text-slate-600 transition-colors dark:text-slate-300">
                                    {item.label}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* Ad/Banner Small */}
            <div className="group relative h-64 cursor-pointer overflow-hidden rounded-xl shadow-sm">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                        backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgfXUTr3NhcxfKeq9hYvib_H2n856vH_7CTKv2mhj1UIkGahDORS0wuhzybRWjVlm4uIq1HtMWZx3z3OIUstIznl4BUgVNc90PSXRk7I4fAfKPCBIZPa15MgoT2dhWvPuoCXnBqlg1lGYmJ_mdqSh-wLM_J-9md1maWswm_BaxmcReP3SsgoU6Xpti8MLWo4f0T7tFeXzChWdzv4JEjWNypii6TffzeDZUJLTRM7c3YwjDE2lrhN3DmEHvTzxMNlkyoKLXCIIHTg")',
                    }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-lg font-bold leading-tight text-white">Combo VinWonders + Cáp treo</p>
                    <p className="mt-1 text-sm text-slate-200">Ưu đãi giảm 15%</p>
                </div>
            </div>
        </aside>
    );
};

export default SidebarFilter;
