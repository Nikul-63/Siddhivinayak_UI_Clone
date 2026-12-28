import React from 'react';
import industryImg from '../assets/service_image_1.jpg';
import solutionImg from '../assets/service_image_2.jpg';
import serviceImg from '../assets/service_image_3.jpg';
import { FaIndustry, FaClipboardList, FaGear } from "react-icons/fa6";

const FEATURE_CARDS = [
    {
        title: "YOUR INDUSTRY",
        description: "We know the specific requirements and pressure of your industry. After all, we not only sell product but also application-technical solutions that will bring you forward.",
        href: "#industry", 
        image: industryImg, 
        overlayClass: "bg-[#1D6E6A]/80",
        Icon: FaIndustry,
    },
    {
        title: "OUR SOLUTION",
        description: "Here you will find the advantages of the leading brand manufacturers - from adhesives, electrical potting compounds, composites and tooling materials to additives, pigments and dyes for the coatings...",
        href: "#solutions",
        image: solutionImg, 
        overlayClass: "bg-slate-900/74",
        Icon: FaClipboardList,
    },
    {
        title: "OUR SERVICES",
        description: "As a competence center, we combine many years of experience with raw materials and in-depth application knowledge in order to best support you with our individualized services for your formulations...",
        href: "#services",
        image: serviceImg, 
        overlayClass: "bg-[#15524E]/80",
        Icon: FaGear,
    },
];

export default function FeatureStrip(){
    return (
        <section className="w-full">
            <div className="grid w-full grid-cols-1 md:grid-cols-3">
                {FEATURE_CARDS.map(({ title, description, href, image, overlayClass, Icon}) => (
                   <article key={title} className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden px-6 py-12 text-center text-white lg:min-h-[431px] lg:px-10">
                        {/* Background Img */}
                        <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                        {/* Tintend Overlay */}
                        <div className={`absolute inset-0 ${overlayClass}`}/>

                        {/* Content */}
                        <div className="relative z-10 flex max-w-sm flex-col items-center">
                            {/* Circular icond badge */}
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1D6E6A] shadow-md">
                                <Icon className="text-xl" />
                            </div>
                            <h2 className="text-lg font-bold uppercase tracking-wider sm:text-xl">
                                {title}
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-white/90">
                                {description}
                            </p>

                            <a href={href} className="mt-6 inline-block rounded-full border border-white/80 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#1D6E6A]">
                                Read More
                            </a>
                        </div>
                   </article> 
                ))}
            </div>
        </section>
    )
}