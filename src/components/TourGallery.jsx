import React from 'react';

const TourGallery = ({ images }) => {
    if (!images || images.length === 0) return null;

    return (
        <div className="mb-8 grid h-[300px] w-full grid-cols-1 gap-2 overflow-hidden rounded-2xl sm:h-[400px] md:grid-cols-4 md:grid-rows-2">
            {/* Main Image (Large) */}
            <div className="group relative overflow-hidden bg-slate-200 md:col-span-2 md:row-span-2">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${images[0]}')` }}
                ></div>
            </div>

            {/* Secondary Images (Small) */}
            {images.slice(1, 5).map((img, index) => (
                <div
                    key={index}
                    className="group relative hidden overflow-hidden bg-slate-200 md:block md:col-span-1 md:row-span-1"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url('${img}')` }}
                    ></div>
                    {/* Show "View All" on the last image if there are more */}
                    {index === 3 && images.length > 5 && (
                        <div className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/40 font-bold text-white transition-colors hover:bg-black/50">
                            Xem tất cả ảnh
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default TourGallery;
