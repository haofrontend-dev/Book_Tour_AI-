import React from 'react';
import { Link } from 'react-router-dom';
import TourGallery from '../components/TourGallery';
import BookingForm from '../components/BookingForm';
import TourCard from '../components/TourCard';

const TourDetail = () => {
    const images = [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC2zL0jW-ep3zY_ac3c7_JwbwXkBno_4bvkrNt2Ldai-QnJsT0chb5vSlFTcfnPh3l3L62-WFq8HlzPEujy5Dh8NUC0UH26LnjDlEvbxE1jAbJjAx7pQjVtqUsSVYj-RefW0w8UXlnd68nrxoSr6SYmETfqAwgdBPUcpOdHoBCxwltUtussxnzGR04s-AYln77C6CyG7ve-jqlqJKj92wQ3YhvpGtcgbCC_2yMAd13fYzaHRhSI1Tk_LbIun9eVvZOUeBBu9f6Xkg',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAiLJyd4X0iTAyOg9J8uxWPxsiNJbQzxf4hXdSYY3QhcPf38BxU45pUdXps9I5A1NOrK-fAqY8-y8Vb2B66OQCGCdA7CecfaULbAwBIjOPFw1GmNM8-z6vAMAnv7c_wygwvFh7PWPJ6xc9R0uo2WEWeo-xs7iJCiTIrV2fFg9RLx5LMS7F88HYPUhBN1jPWzwlTGlAl7Wm6iulXT4w4DgDxl9eC02Wc7cuWg2Lt-dQYT5MDUtZV8csB65erdA_Um4sKV9d7PFUngQ',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCMd2uzgUMO4U1IpqY5wMNwFlJGKXn_BLTVVE1wGgMUvi_A6REQvUHO9nEahSZtixg3H1CP_u-8v_0mcI4loy97i1inlRbJ81XBqxeC0HnHnXnCRQF9XqkGDgux8ptE7NG_cpbrvD3lg6ylbXXb5TwCYZJnssSAT_AvbI1rg1aLnv4SpdP6lkOy_17xusFQr628gLs0W7Z_l7oy4Dcp92pGjcX601ZHiAQcpPyishQAmfRH_P-ppy8ecSgnJodu_vNq-lRWMmPizw',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCqrdwz3CaNlqgdhv_xOp-AEWY2ggRSODxT7pJfI88xN_S8ILIlGiPy3TqhlnWGQ9NVL_kyp3JzpwFtV1sp_Jtw_jbFzwMNWnFnvTnyLW5DsHV80eDPythNGaFYMak_ee5IA4toxuIrNpocSQNZb9FKo5z5LxdAmn0Dd8VMChdkp-cjwZrIvrkshDe6fuRfUPRu7hD0w0FmQRtOuPrZxQhEGfA8QU67UC1V2VI8xi9D7x6dkdhHiwIrC7nG_lSAuiIfaILraH0yMw',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC1quhKYIzlfcDumGel2fSoBFd4SRk1bPzb3xuJOyWuUtogLYAXcaJpYZ71943JXAMt1DwaNdGFcgIC6egnBuRtHhau-DCG8cqb4AO8iwGebosVwyk501NfS3XtnQl-GK_CVxnO4Sc1qK1Das56kPbQJczL5WC-HolvJCsyRjGW46FqdR_4d82-i-_K9boefKhbITMjA4aQzykid8MX7Wix5D6hXzBgQwYCwfNBrUM0Xg2UviJs5zq_IMslWcDq1Ir4sC2pqmE4uw',
    ];

    const relatedTours = [
        {
            id: 2,
            title: 'Tour Đảo Yến - Hòn Nội ngắm bãi tắm đôi',
            rating: 4.8,
            reviews: 150,
            duration: 'Trong ngày',
            featureIcon: 'location_on',
            featureText: 'Khởi hành từ Cảng Cầu Đá',
            oldPrice: '650.000đ',
            price: '590.000đ',
            image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCrd3g4ZElmVvtXQC4MjwSZK5wHwpBMw54-bIhYJdyCenzCbmXtRPLu_GtxzYvCUV8O0yEPymL1Z_5DbWMTENYiKIjsBznowchmq3ILVeKw1EjH3GCmQc5YnFPQ-aJlybPlsfefcZydqABf39OdbiMDNJPHatTDgXBgMs9k9G5ORb-HTpY3zivswOetkvx9vmFdePwpyxlQkIh2h2Gu80xfgKK2kXf_9TnzvDn6LXF7grqkUB99JLpkG2pmYpK4ohvyiDNyp296Tg',
        },
        {
            id: 3,
            title: 'Vé VinWonders Nha Trang trọn gói cáp treo',
            rating: 4.9,
            reviews: 200,
            duration: 'Vé có giá trị trong ngày',
            featureIcon: 'confirmation_number',
            featureText: 'Vé điện tử QR Code',
            oldPrice: '880.000đ',
            price: '800.000đ',
            image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDV2ih31BH4TQ-n7VGQITXv_GXcqE22fWG1CG2wmqF5VQWtYr1roRNVOCF_yTV20ZSFWCg3QIyjXqEG2z-aLTb8MommAy4bWQ6_n9dNSZkq-EL_9sb8S_EvcJySk53zAUh7n5mOZKJWOP9Fqz7gHVvjiJE79dXl8Q5nE19wRW23FcCjxKhHbv6sfXhF7fp8gyqlUAwy6mH7rr1gQ1a1-tlpb8g2SjJg5P9ZfPjky3GvQVHiEMUNvt5wppOzYvA4gr7DaskySV_QTQ',
        },
        {
            id: 4,
            title: 'Tour du thuyền ngắm hoàng hôn vịnh Nha Trang',
            rating: 5.0,
            reviews: 45,
            duration: '4 tiếng (17:00 - 21:00)',
            featureIcon: 'restaurant',
            featureText: 'Bao gồm ăn tối tôm hùm',
            oldPrice: '1.200.000đ',
            price: '950.000đ',
            image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCNjemeMw5KSTp4dQKLWcCnTfsylwh5g8oF_2rQgrbWpfYAnwzKFbisXei8Hu-mB85JLnUzIgpSghi5LEP7dC0SfOfMbg4OavC8YxklQMTeb25PQFPksuOFiphr_Y_ZsrybsqMs9G1VcQFNufNXtkktnw6fC2xm3c5Lk3sahZBqJXqDpi1OQWMaom9AIsgp924iOF6KjzldTAqcPaHsnENhg0Mt4IAZ9mD-ab0mKVHAPAmFoZSai2v6foZHkgM8pcSLoICu8euf1Q',
        },
        {
            id: 5,
            title: 'City Tour Nha Trang - Tháp Bà - Chùa Long Sơn',
            rating: 4.7,
            reviews: 68,
            duration: '1 ngày',
            featureIcon: 'directions_bus',
            featureText: 'Xe du lịch đời mới',
            oldPrice: '450.000đ',
            price: '350.000đ',
            image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDW2FvvWd1wXXF7wAX9PPSP_VvGlRy-okGAoRpJn68DOYuryzQwd3mOmMlYb6j2gLWQdAUOa-rAeNZzjxVCi1l2WnyRHr_0qqlO5ie1hEy-ou-WPSV1R-3HYr0Pi6WglZIZt_mApZ1oSFBmaWcOUQs-K2hObfAK8Zp84La0cSSrq-iJakR_tch5jmixLrvnnxR5f2lfAsMk8w0THrEuWs9h5MWqEqCOfFMYJMOwQtue0L4xVaHBivRAscXeMgwa1GV2IsIjVQbFvw',
        },
    ];

    return (
        <div className="mx-auto max-w-[1200px] px-4 pt-6 pb-20 sm:px-6 lg:px-8">
            {/* Breadcrumbs */}
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Link to="/" className="transition-colors hover:text-primary">
                    Trang chủ
                </Link>
                <span className="material-symbols-outlined text-base">chevron_right</span>
                <Link to="/tours" className="transition-colors hover:text-primary">
                    Tour Nha Trang
                </Link>
                <span className="material-symbols-outlined text-base">chevron_right</span>
                <span className="font-medium text-slate-900 dark:text-white">Tour 3 Đảo VIP</span>
            </div>

            {/* Header Info */}
            <div className="mb-6">
                <h1 className="md:text-4xl text-3xl font-bold leading-tight text-slate-900 dark:text-white">
                    Tour 3 Đảo Nha Trang VIP - Hòn Mun - Làng Chài - Hòn Tằm
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1 text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="material-symbols-outlined text-lg">
                                star
                            </span>
                        ))}
                        <span className="ml-1 text-sm font-bold text-slate-900 dark:text-white">4.9</span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">(342 đánh giá)</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                        <span className="material-symbols-outlined text-lg">location_on</span>
                        <span>Nha Trang, Khánh Hòa</span>
                    </div>
                </div>
            </div>

            {/* Image Gallery */}
            <TourGallery images={images} />

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-10">
                    {/* Quick Info Bar */}
                    <div className="grid grid-cols-2 gap-4 rounded-xl bg-white p-5 shadow-sm sm:grid-cols-4 dark:bg-[#151f2a]">
                        {[
                            { icon: 'schedule', title: 'Thời gian', value: '1 Ngày (8h - 16h)' },
                            { icon: 'directions_boat', title: 'Phương tiện', value: 'Cano cao tốc' },
                            { icon: 'groups', title: 'Quy mô', value: 'Nhóm ghép 20-25k' },
                            { icon: 'translate', title: 'Ngôn ngữ', value: 'Tiếng Việt / Anh' },
                        ].map((item, index) => (
                            <div key={index} className="flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                    <span className="text-primary material-symbols-outlined">{item.icon}</span>
                                    <span className="text-xs font-medium uppercase">{item.title}</span>
                                </div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Description */}
                    <div>
                        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Điểm nổi bật</h2>
                        <div className="prose prose-slate max-w-none text-slate-600 dark:prose-invert dark:text-slate-300">
                            <p className="mb-4">
                                Khám phá vẻ đẹp bất tận của vịnh Nha Trang với hành trình 3 đảo VIP. Bạn sẽ được trải nghiệm cano cao
                                tốc lướt trên sóng biển, lặn ngắm những rạn san hô đầy màu sắc tại <strong>Hòn Mun</strong> - khu bảo
                                tồn biển đầu tiên tại Việt Nam.
                            </p>
                            <p>
                                Thưởng thức bữa trưa hải sản tươi ngon ngay trên nhà bè tại <strong>Làng Chài</strong> và thư giãn tuyệt
                                đối với dịch vụ tắm bùn khoáng nóng trứ danh tại khu phức hợp <strong>Hòn Tằm</strong> 5 sao. Đây là lựa
                                chọn hoàn hảo cho gia đình và nhóm bạn muốn có một ngày trọn vẹn niềm vui.
                            </p>
                        </div>
                    </div>

                    {/* Itinerary */}
                    <div>
                        <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">Lịch trình chi tiết</h2>
                        <div className="border-primary/20 relative ml-3 space-y-8 border-l-2 pl-8">
                            {[
                                {
                                    time: '08:00 - 08:30',
                                    title: 'Đón khách',
                                    desc: 'Xe và HDV đón quý khách tại khách sạn trong trung tâm thành phố hoặc điểm hẹn.',
                                    icon: 'directions_bus',
                                },
                                {
                                    time: '09:00',
                                    title: 'Hòn Mun (Khu bảo tồn biển)',
                                    desc: 'Quý khách tự do bơi lội, lặn ngắm san hô bằng kính lặn ống thở.',
                                    icon: 'scuba_diving',
                                    image:
                                        'https://lh3.googleusercontent.com/aida-public/AB6AXuDv4bDIBdEo2KR_WyrRBjE9ZEW_ZyjNndatbeNY1zUDaDh0iJcWogC6X_v_pRg_NaMFIw0Gj4MTKcrRfCH5LqmijSCUQiYNyM4Br7E8f1y3VmKUw4q6_buIyfvq7-F8TgVZl7VkdTLsm2oBakF3cmuDFYkCEZpWNk7f8259KSnI4IILKPgkZdUgeVxM9QdssIxpDzy_GcI9KJUbmQ-519EvwJxyFO5lh2OQG-J5Ufhc_zyfpOjb5K2d-ZQbZb71I24SutqmR8RZeA',
                                },
                                {
                                    time: '11:30',
                                    title: 'Ăn trưa tại Làng Chài',
                                    desc: 'Tham quan hệ thống lồng bè và dùng bữa trưa thực đơn hải sản phong phú.',
                                    icon: 'restaurant',
                                },
                                {
                                    time: '13:30',
                                    title: 'Hòn Tằm Resort',
                                    desc: 'Trải nghiệm tắm bùn khoáng nóng và hồ bơi vô cực.',
                                    icon: 'spa',
                                },
                                {
                                    time: '16:00',
                                    title: 'Kết thúc tour',
                                    desc: 'Cano đưa quý khách về lại đất liền. Xe đưa quý khách về lại khách sạn.',
                                    icon: 'flag',
                                },
                            ].map((item, index) => (
                                <div key={index} className="relative">
                                    <div className="bg-primary ring-white dark:ring-[#101922] absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full ring-4">
                                        <span className="material-symbols-outlined text-[14px] text-white">{item.icon}</span>
                                    </div>
                                    <div>
                                        <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-white">
                                            <span className="text-primary">{item.time}</span>
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-slate-600 dark:text-slate-300">{item.desc}</p>
                                        {item.image && (
                                            <div className="mt-3 overflow-hidden rounded-lg">
                                                <div
                                                    className="h-48 w-full bg-cover bg-center"
                                                    style={{ backgroundImage: `url('${item.image}')` }}
                                                ></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Inclusions / Exclusions */}
                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-[#151f2a]">
                            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-green-600 dark:text-green-400">
                                <span className="material-symbols-outlined">check_circle</span>
                                Bao gồm
                            </h3>
                            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                                {[
                                    'Xe đưa đón tại trung tâm TP',
                                    'Cano cao tốc đời mới',
                                    'Vé vào cổng các đảo',
                                    'Vé tắm bùn Hòn Tằm',
                                    'Ăn trưa thực đơn hải sản',
                                    'Bảo hiểm du lịch',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="mt-1 block h-1.5 w-1.5 min-w-[6px] rounded-full bg-green-500"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-[#151f2a]">
                            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-red-500 dark:text-red-400">
                                <span className="material-symbols-outlined">cancel</span>
                                Không bao gồm
                            </h3>
                            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                                {[
                                    'Thuế VAT (nếu lấy hóa đơn)',
                                    'Chi phí cá nhân ngoài chương trình',
                                    'Trò chơi thể thao nước (dù bay...)',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="mt-1 block h-1.5 w-1.5 min-w-[6px] rounded-full bg-red-400"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column: Booking Sidebar */}
                <div className="relative lg:col-span-1">
                    <BookingForm price={750000} oldPrice={950000} />
                </div>
            </div>

            {/* Related Tours */}
            <div className="mt-16">
                <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Có thể bạn sẽ thích</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {relatedTours.map((tour) => (
                        <TourCard key={tour.id} tour={tour} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TourDetail;
