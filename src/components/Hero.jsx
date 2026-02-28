import React from 'react';
import SearchWidget from './SearchWidget';

const Hero = () => {
    const heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuDFKl0rUT579NAyfRjv-DkU6CXvKfXAF8n1b9ksbhPXq0DRbSTj-iyN3G2GM4W5XML46pWYgefjQ9x7zpwyaMuYwWIZOec--QDdbAHYwK_oKAzOp3cAPXNQEsW0-poRliEWUPyPG1t0poQuFZLQh97jpVLQeXVwAef67BuG1-dwagBhuSgOUQLdd8MLJ0qCxm90iC4L-Z1RXttSD3vcW0ITu7dw3taRajQZdeF_e3igdIWxSLowKaWLVfQf4Ei2x2UbUOFcBjPG4A";

    return (
        <section className="relative">
            <div
                className="relative flex min-h-[500px] flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-20 lg:min-h-[600px]"
                data-alt="Stunning aerial view of Nha Trang beach with turquoise water and white sand"
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.4) 100%), url("${heroImage}")` }}
            >
                <div className="relative z-10 flex max-w-4xl flex-col gap-6 text-center animate-fade-in-up">
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-white/90">Chào mừng đến với thiên đường biển đảo</span>
                        <h2 className="font-display text-4xl font-black leading-tight tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl">
                            Khám phá vẻ đẹp bất tận của Nha Trang
                        </h2>
                        <p className="mx-auto max-w-2xl text-base font-medium text-white/90 sm:text-lg">
                            Trải nghiệm kỳ nghỉ trong mơ với các tour du lịch chất lượng cao, giá tốt nhất thị trường và dịch vụ tận tâm.
                        </p>
                    </div>
                </div>
            </div>
            <SearchWidget />
        </section>
    );
};

export default Hero;
