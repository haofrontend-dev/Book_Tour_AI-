import React from 'react';

const Features = () => {
    const features = [
        {
            icon: 'verified_user',
            title: 'Uy tín hàng đầu',
            description: 'Hơn 10 năm kinh nghiệm tổ chức tour biển đảo tại Nha Trang.',
            color: 'blue'
        },
        {
            icon: 'paid',
            title: 'Giá tốt nhất',
            description: 'Cam kết giá gốc tận xưởng, không qua trung gian.',
            color: 'green'
        },
        {
            icon: 'support_agent',
            title: 'Hỗ trợ 24/7',
            description: 'Đội ngũ nhân viên nhiệt tình sẵn sàng hỗ trợ bạn mọi lúc.',
            color: 'orange'
        },
        {
            icon: 'thumb_up',
            title: 'Chất lượng 5 sao',
            description: 'Hàng ngàn đánh giá 5 sao từ khách hàng hài lòng.',
            color: 'purple'
        }
    ];

    const getColorClasses = (color) => {
        const classes = {
            blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600',
            green: 'bg-green-50 text-green-600 group-hover:bg-green-600',
            orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-600',
            purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600'
        };
        return classes[color] || classes.blue;
    };

    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="mb-12 flex flex-col items-center text-center">
                    <span className="mb-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">VỀ CHÚNG TÔI</span>
                    <h2 className="text-3xl font-black text-text-main sm:text-4xl">Tại sao chọn Nha Trang Tourist?</h2>
                    <p className="mt-4 max-w-2xl text-text-muted">Chúng tôi tự hào mang đến những trải nghiệm du lịch tuyệt vời nhất với dịch vụ chuyên nghiệp và tận tâm.</p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div key={index} className="group flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                            <div className={`flex size-12 items-center justify-center rounded-xl transition-colors group-hover:text-white ${getColorClasses(feature.color)}`}>
                                <span className="material-symbols-outlined">{feature.icon}</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-text-main">{feature.title}</h3>
                                <p className="mt-2 text-sm text-text-muted">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
