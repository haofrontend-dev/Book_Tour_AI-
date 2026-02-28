import React from 'react';
import { Link } from 'react-router-dom';

const TourCard = ({ tour }) => {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800">
            <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-white/20 p-1.5 text-white backdrop-blur-sm transition-colors hover:bg-white/40 hover:text-red-500">
                    <span className="material-symbols-outlined block text-xl">favorite</span>
                </div>
                {tour.badge && (
                    <div className={`absolute left-3 top-3 z-10 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${tour.badgeColor || 'bg-red-500'}`}>
                        {tour.badge}
                    </div>
                )}
                <Link to={`/tours/${tour.id}`} className="block h-full w-full">
                    <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url("${tour.image}")` }}
                    ></div>
                </Link>
            </div>
            <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-yellow-400">star</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{tour.rating}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">({tour.reviews} đánh giá)</span>
                </div>
                <h3 className="group-hover:text-primary mb-2 line-clamp-2 text-base font-bold leading-tight text-slate-900 transition-colors dark:text-white">
                    {tour.title}
                </h3>
                <div className="mt-auto mb-4 flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="material-symbols-outlined text-base">schedule</span>
                        <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="material-symbols-outlined text-base">{tour.featureIcon || 'location_on'}</span>
                        <span>{tour.featureText}</span>
                    </div>
                </div>
                <div className="border-t border-slate-100 mt-auto flex items-center justify-between pt-4 dark:border-slate-700">
                    <div className="flex flex-col">
                        {tour.oldPrice && <span className="text-xs text-slate-400 line-through">{tour.oldPrice}</span>}
                        <span className="text-primary text-lg font-bold">{tour.price}</span>
                    </div>
                    <button className="bg-primary hover:bg-primary-dark shadow-blue-200 rounded-lg px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors dark:shadow-none">
                        Đặt ngay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TourCard;
