import React from 'react';
import { Link } from 'react-router-dom';
import SidebarFilter from '../components/SidebarFilter';
import TourCard from '../components/TourCard';

const mockTours = [
    {
        id: 1,
        title: 'Tour 3 Đảo VIP: Hòn Mun - Làng Chài - Hòn Tằm (Cano cao tốc)',
        rating: 4.8,
        reviews: 120,
        duration: 'Trong ngày (8:00 - 16:00)',
        featureIcon: 'location_on',
        featureText: 'Khởi hành từ Cảng Cầu Đá',
        oldPrice: '850.000đ',
        price: '650.000đ',
        badge: 'Hot Sale',
        badgeColor: 'bg-red-500',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwICrDZLrlKvnPomb_l8PjwR-a8VxuXfQ1DwddzKtpLT4kb0qibR4VQH-Dydny2tPJ5mc8bXVka4-Iml_y4kEy1h7PuGET76IgTObUCAtpuUctS8okEY6Ck-OdRtpAeyd7xmZYdfkDdU5Q7FRf8If1cyvYMPVnXwb7QDXocdwqIIzv5NSA5WJGYtNWZgM_Qp3QGr-ieT_1zki4sK5BBWGdIvqs6HyZ5vnVBmzoHpBtRcjS6Ca74q-pqZjvYBFBkGJTzmKDx4JylQ'
    },
    {
        id: 2,
        title: 'VinWonders Nha Trang trọn gói vui chơi không giới hạn',
        rating: 5.0,
        reviews: 200,
        duration: 'Vé có giá trị trong ngày',
        featureIcon: 'confirmation_number',
        featureText: 'Vé điện tử QR Code',
        oldPrice: '880.000đ',
        price: '800.000đ',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVUV7SaCE-KHWEUQsegW1rgC3oaRIu9WIM-zilfyb1bNBK1BKDpda02mCK2oRAvrEyfTMaHXhYjUMopU_YIwBA7bk8e0mJqOEAG5HdTkorOKjqdlQSFnEve1GwagqkNrJqTn1BZIaQ8i4XuxPgr5g2lbH0CXHY30QQIo2LIT5kMcGcwR_O0uAJPBoenn6DCsd2nHhcxZGrk6gK7vsgAYCS7KasJcPuvvDEKdPMREQjDIqyFHEaKoG7rrCcHsoGXrFM5GlxKhAzHg'
    },
    {
        id: 3,
        title: 'Tour Hang Rái - Vĩnh Hy - Vườn Nho (Khởi hành hàng ngày)',
        rating: 4.5,
        reviews: 85,
        duration: '1 ngày (7:30 - 17:00)',
        featureIcon: 'directions_bus',
        featureText: 'Xe du lịch đời mới',
        price: '550.000đ',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCr_5L6tItLXh7KL1QcVNFoCb6gLfDVSOK-uJwtoGUZbwjCYolTNjV5oNtVoyoGtqnhMAdM2GsySrDWq5hJEk9GK_4AhLzYSqhCpOmAjYsRGfAOKQr34ykb6bjDQkjHjZg8vy6HdRqWuoJ5wbCwmcFnHydZD_4oK4s1xpf89QezbGcTqLfWEEngWzVlTVE6IxoWq2ICmnQzOOXV9ijuea040845CiUctt5ci11YlQqPrSABtt-OBy9m7x3jnPMpdlaa3ciwDi-iGw'
    },
    {
        id: 4,
        title: 'Du thuyền Emperor Cruises ngắm hoàng hôn vịnh Nha Trang',
        rating: 4.9,
        reviews: 45,
        duration: '4 tiếng (17:00 - 21:00)',
        featureIcon: 'restaurant',
        featureText: 'Bao gồm ăn tối tôm hùm',
        oldPrice: '1.500.000đ',
        price: '1.250.000đ',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjyLW0T7eXrLTllANGfJBk1Paeih5IVZrom9gAGLKT904buZKARF2tKcpvnGA8eCtX7le-D4wmYVoqZlHgmRfYkXUyYvImhb07PUb4rGZ0qevmnT7xaeIXBOGU1aE-BX2ueD0nBajuesxmgx0GtxDIaANaUwFRKDrseZiCc0tkGrEMHy0ySzYo5alWUldsNV0IwzlI2qj261dRS4Fbjsu5lnmO0L_suPf7bW0aysZmbj3vVrw0Jcc63ozUk6o3GTHvYibXuzOang'
    },
    {
        id: 5,
        title: 'Khám phá Công viên du lịch Yang Bay - Tắm khoáng nóng',
        rating: 4.3,
        reviews: 32,
        duration: 'Trong ngày',
        featureIcon: 'spa',
        featureText: 'Tắm bùn khoáng',
        price: '450.000đ',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHJQUcNQRXHbOgap4wtuJ9dyrv4GARnll-Zc3f0f0J_Cvadm67na2ekDSTHmokeiwYSRQk0vo9CWIvKtp5Dqlhj7gjVOaR_7NSV9bcqeXDkpy9E1shLxswgV0fmMzR5CDVGi7z_LPQY3ZoVC2tZH1u9iJfcV_9o6pSExHPJrO4ZD8UwJ82eCkm4PYgKOvUXzOlWWkLjTBLtJ8THf8JDG8JMWnhbBQptSILX8Ur3QGRqYsiUMYfAs9JPu1avQErCDYCKmvk11qjhg'
    },
    {
        id: 6,
        title: 'Tour Điệp Sơn - Dốc Lết: Con đường đi bộ giữa biển độc đáo',
        rating: 4.7,
        reviews: 68,
        duration: '1 ngày (7:30 - 16:30)',
        featureIcon: 'photo_camera',
        featureText: 'Check-in sống ảo cực đẹp',
        badge: 'New',
        badgeColor: 'bg-green-500',
        oldPrice: '700.000đ',
        price: '600.000đ',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVj5-jDG8OXN3xM0GgYb9X5jEuhfmqFEEXqOhO5kS6un_2-JdnDGUSoz9JEzaQls89TqXRKP_5e-nFiqo3JobQvoTaq81xDbr8cfP1yG1vMTq1neFQWqM8_vpRDTPn7F3EITCudufw5pmmDrSGklkqEtpBzgEUDfMFCh9HNqG7GfOck5IUyNGOrJXi0uLgREsYxPebgCg_jiIizhZfJBMy3qDNWVPwn-4zMRyai_R62GHCY3lx2nHrf2rJsYAXF9I97NmY52lFOA'
    }
];

const Tours = () => {
    return (
        <div className="flex-grow">
            {/* Hero Section */}
            <div className="relative h-[280px] w-full overflow-hidden bg-slate-900">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{
                        backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD03rjcpjCNq-fCeQIwSAkHnMHv8exAeMEJGvxI6V8yw5ivREUq6EzIa4Plv0z2UJjs7awF4e_PGcKZu05jF13vwcZwP4tF0zArPAEZuH3OEJlzWiMmoz_FliT9Dazxr4RXqekOM6fB-809ZqAJlLfFT93M9C9W_QloErCVSP0nIGXXPJqP-nWIGc6fzOw0h-02ea10DPApsPSPyiZO3iYRRjRmH31-yb4g5VIkS-T5jfQtK364WaMTF29bXpreXW60VLOIYj_qkA")',
                    }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="container mx-auto flex h-full max-w-[1200px] flex-col justify-end px-4 pb-8 relative">
                    <h2 className="mb-2 text-3xl font-bold text-white shadow-sm md:text-4xl">Khám phá Nha Trang</h2>
                    <p className="mb-4 max-w-2xl text-lg text-slate-200">
                        Thiên đường biển đảo với những bãi cát trắng mịn và làn nước trong xanh.
                    </p>
                    {/* Breadcrumbs */}
                    <div className="flex flex-wrap gap-2 text-sm text-slate-300">
                        <Link to="/" className="transition-colors hover:text-white">
                            Trang chủ
                        </Link>
                        <span>/</span>
                        <a href="#" className="transition-colors hover:text-white">
                            Du lịch Miền Trung
                        </a>
                        <span>/</span>
                        <span className="font-medium text-white">Tour Nha Trang</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-[1200px] px-4 py-8">
                <div className="flex flex-col gap-8 lg:flex-row">
                    {/* Sidebar Filter */}
                    <SidebarFilter />

                    {/* Tour List Grid */}
                    <div className="w-full lg:w-3/4">
                        {/* Results Header */}
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Hiển thị <span className="font-bold text-slate-900 dark:text-white">12</span> tour phù hợp
                            </p>
                            {/* Sort Desktop */}
                            <div className="hidden items-center gap-2 md:flex">
                                <span className="text-sm text-slate-500">Sắp xếp:</span>
                                <button className="text-primary flex items-center text-sm font-medium">
                                    Phổ biến nhất <span className="material-symbols-outlined text-base">expand_more</span>
                                </button>
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {mockTours.map((tour) => (
                                <TourCard key={tour.id} tour={tour} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-10 flex items-center justify-center gap-2">
                            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                                <span className="material-symbols-outlined text-sm">chevron_left</span>
                            </button>
                            <button className="bg-primary flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-white shadow-sm">
                                1
                            </button>
                            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                                2
                            </button>
                            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                                3
                            </button>
                            <span className="px-1 text-slate-400">...</span>
                            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                                <span className="material-symbols-outlined text-sm">chevron_right</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tours;
