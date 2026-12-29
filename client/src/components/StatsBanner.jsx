import React from 'react';
import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';
import banner3 from '../assets/banner3.png';

const STATS = [
    {
        id: 1,
        value: "5+",
        label: "YEARS OF EXPERTISE",
        image: banner1,
        alt: "Years of expertise icon",
    },
    {
        id: 2, 
        value: "10+",
        label: "GLOBAL BRANCHES",
        image: banner2,
        alt: "Global branches icon",
    },
    {
        id: 3, 
        value: "5,000+",
        label: "CUSTOMERS",
        image: banner3,
        alt: "Customers icon",
    },
];

const StatsBanner = () => {
    return (
        <section className="w-full bg-white py-6 px-4 sm:px-8 lg:py-10">
            <div className="mx-auto max-w-[1440px]">
                <div className="rounded-[6px] bg-[#1D6E6A] px-6 py-10 text-white shadow-sm sm:px-10 lg:py-12">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
                        {STATS.map(({ id, value, label, image, alt}) => (
                            <div key={id} className="flex flex-col items-center justify-center text-center">
                                {/* Circular translucent icon badge */}
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                                    <img className="flex items-center justify-center w-10 h-10" src={image} alt={alt} />
                                </div>

                                {/* Big stat number */}
                                <h3 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                                    {value}
                                </h3>

                                {/* Subtitle Label */}
                                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-sm">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default StatsBanner;