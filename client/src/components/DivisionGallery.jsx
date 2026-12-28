import React from 'react';
import Img1 from '../assets/division_img_1.jpg';
import Img2 from '../assets/division_img_2.jpg';
import Img3 from '../assets/division_img_3.jpg';
import Img4 from '../assets/division_img_4.jpg';
import Img5 from '../assets/division_img_5.jpg';
import Img6 from '../assets/division_img_6.jpg';

import Icon1 from '../assets/division_icon_1.png';
import Icon2 from '../assets/division_icon_2.png';
import Icon3 from '../assets/division_icon_3.png';
import Icon4 from '../assets/division_icon_4.png';
import Icon5 from '../assets/division_icon_5.png';
import Icon6 from '../assets/division_icon_6.png';

const DIVISIONS = [
    {
        id: 1, 
        title: "DYESTUFF DIVISION",
        image: Img1, 
        icon: Icon1, 
        href: "#dyestuff",
    },
    {
        id: 2, 
        title: "SULPHUR & BULK CHEMICAL DIVISION",
        image: Img2, 
        icon: Icon2, 
        href: "#sulphur-bulk",
    },
    {
        id: 3, 
        title: "WATER PURIFICATION DIVISION",
        image: Img3, 
        icon: Icon3, 
        href: "#water-purification-1",
    },
    {
        id: 4, 
        title: "WATER PURIFICATION DIVISION",
        image: Img6, 
        icon: Icon4, 
        href: "#water-purification-2",
    },
    {
        id: 5, 
        title: "CHLOR ALKALI DIVISION",
        image: Img5, 
        icon: Icon5, 
        href: "#chlor-alkali",
    },
    {
        id: 6, 
        title: "PHARMA DIVISION",
        image: Img6,
        icon: Icon6,
        href: "#pharma",
    },
    {
        id: 7,
        title: "DYE INTERMEDIATE DIVISION",
        image: Img5,
        icon: Icon4,
        href: "#dye-intermediate",
    },
    {
        id: 8,
        title: "DYESTUFF DIVISION",
        image: Img1,
        icon: Icon1,
        href: "#dyestuff-2",
    },
];

const DivisonGallery = () => {
    return (
        <section id="division" className="w-full bg-white py-12 px-4 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                    {DIVISIONS.map(({id, title, image, icon, href}) => (
                        <a key={id} href={href} className="group flex flex-col overflow-hidden bg-white shadow-sm ring-1 ring-gray-100 transition-shadow duration-300 hover:shadow-lg">
                            {/* Card Image */}
                            <div className="relative aspect-[389/378] w-full overflow-hidden bg-[#f8f8f8]">
                                <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                            </div>

                            {/* Overlapping Circular Icon Badge */}
                            <div className="relative z-10 -mt-5 flex justify-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border-none border-white bg-[#1D6E6A] shadow-md transition-transform duration-300 group-hover:scale-105">
                                    <img src={icon} alt="" className="h-[20px] w-[20px] object-contain brightness-0 invert" />
                                </div>
                            </div>

                            {/* Card Title */}
                            <div className="flex flex-1 items-center justify-center px-4 pt-4 pb-6 text-center bg-[#f8f8f8]">
                                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-900 transition-colors group-hover:text-[#1D6E6A]">
                                    {title}
                                </h3>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default DivisonGallery;