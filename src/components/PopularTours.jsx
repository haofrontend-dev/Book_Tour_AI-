import React from 'react';

const PopularTours = () => {
    const tours = [
        {
            title: "Tour 3 Đảo VIP Cano Cao Cấp - Hòn Mun - Làng Chài",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQySDodirJDeibHSkTs7wpYuTqycCmbLFpqlT9ZwMT6ZAL2foAVTvmAJQy5XhPmr87Z7f1pjc5j_J4PkzyLhrNP6oOPEvt5Su6OnBaukVbOlOm_3UpYiCELeQUjwjfQjYrSatZpuAkgVL2YVc0jpBn3CRnuv-1AYaRjJU7vzpg1o7-T7_7QOxzuAUsP2Z_ApajJtmSv_mN6Cne1NO8fc_747f7RhF5Hx3g9F9ErnscwKj2Xc8aPQ8WG5_zH9Seo7oEOACStneQFA",
            discount: "-20%",
            duration: "8:00 - 16:00",
            type: "Ghép đoàn",
            rating: 5,
            reviews: 128,
            priceOld: "750.000đ",
            priceNew: "550.000đ",
            tag: null
        },
        {
            title: "Vé VinWonders Nha Trang - Trải Nghiệm Không Giới Hạn",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZ-S48LpL11LPbcruZj4yNWiUMZ-_xFcAlxbzWZR51im1ISsy9v18i8TxQsP76xCeQRcv5XM2qfXre2HVKB8l1ml6NNHHmFLgroAyBgrB_qi5rqknq25yOWkrJJY6bBeAwPdG1cHuK4VuZmR4oH7ALCdc2ellVzPGLXGLEH_dKx4LplUaTP6dSXtnRAVEDfk1gLHf06ULJvglOHW_eOAXho18sjCLzsWIyf-5zPawGHF0xO89RH5r_ZmrHLapXjXq5GX9SnTKw5g",
            discount: null,
            duration: "1 ngày",
            type: "Vé QR Code",
            rating: 4.5,
            reviews: 856,
            priceOld: null,
            priceNew: "800.000đ",
            offerText: "Giá từ",
            tag: null,
            iconType: "confirmation_number"
        },
        {
            title: "Tour Lặn Biển Scuba Diving Ngắm San Hô Hòn Mun",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsKHBGBHNBUF7czc9OjGmgnJVF3S0wwfqlwRk_cf_qLQNre2uE1b9hFKhvIkGre3PKEF-LaReyRJqNoQ392_k-UTj6_-iEyn3txl6FhRmB34ByglYMzLr6wopRj_6M1W8kMpJKAEJGmsSnFuV1qEhvQGX2htzn1Mhb4tYkf30UkHqT8tr4EOpeQ7XtYCi5EUB21H5fvnUoV7kToJnCN9Qyse_kWI8lnblqh0Gl2g9Yzw_p62dijpN7G1FyuMDbdPe8nIIQZhpD4w",
            discount: null,
            duration: "4 giờ",
            type: "Lặn biển",
            rating: 5,
            reviews: 45,
            priceOld: null,
            priceNew: "950.000đ",
            offerText: "Giá từ",
            tag: "Hot",
            iconType: "scuba_diving"
        }
    ];

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<span key={i} className="material-symbols-outlined text-yellow-400 text-sm fill-current">star</span>);
            } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
                stars.push(<span key={i} className="material-symbols-outlined text-yellow-400 text-sm fill-current">star_half</span>);
            } else {
                stars.push(<span key={i} className="material-symbols-outlined text-gray-300 text-sm">star</span>);
            }
        }
        return stars;
    };

    return (
        <section className="bg-accent/30 py-16 dark:bg-background-dark">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="text-3xl font-black text-text-main sm:text-4xl">Tour Nha Trang Nổi Bật</h2>
                        <p className="mt-2 text-text-muted">Những tour được du khách yêu thích và lựa chọn nhiều nhất</p>
                    </div>
                    <a className="group flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-dark" href="#">
                        Xem tất cả tour
                        <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </a>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {tours.map((tour, index) => (
                        <div key={index} className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-lg dark:bg-gray-900">
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                                {tour.discount && (
                                    <div className="absolute right-3 top-3 z-10 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-sm">{tour.discount}</div>
                                )}
                                {tour.tag && (
                                    <div className="absolute right-3 top-3 z-10 rounded-lg bg-primary px-2 py-1 text-xs font-bold text-white shadow-sm">{tour.tag}</div>
                                )}
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src={tour.image} alt={tour.title} />
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                                <div className="mb-2 flex items-center gap-1 text-xs font-medium text-text-muted">
                                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                                    <span>{tour.duration}</span>
                                    <span className="mx-2">•</span>
                                    <span className="material-symbols-outlined text-[16px]">{tour.iconType || 'group'}</span>
                                    <span>{tour.type}</span>
                                </div>
                                <h3 className="mb-2 text-lg font-bold leading-tight text-text-main group-hover:text-primary">
                                    <a href="#">{tour.title}</a>
                                </h3>
                                <div className="mb-4 flex items-center gap-1">
                                    {renderStars(tour.rating)}
                                    <span className="ml-1 text-xs text-text-muted">({tour.reviews} đánh giá)</span>
                                </div>
                                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-gray-800">
                                    <div className="flex flex-col">
                                        {tour.oldPrice && <span className="text-xs font-medium text-text-muted line-through">{tour.priceOld}</span>}
                                        {tour.offerText && <span className="text-xs font-medium text-text-muted">{tour.offerText}</span>}
                                        <span className="text-xl font-black text-primary">{tour.priceNew}</span>
                                    </div>
                                    <button className="rounded-lg bg-primary/10 px-3 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white">
                                        Đặt ngay
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularTours;
