import React from 'react';
import expertImg from '../assets/expert.jpg';

const EXPERTS = [
    {
        id: 1,
        name: "GUNDERAO MANURKAR",
        bio: "My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.",
        image: expertImg,
    },
    {
        id: 2,
        name: "GUNDERAO MANURKAR",
        bio: "My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.",
        image: expertImg,
    },
    {
        id: 3,
        name: "GUNDERAO MANURKAR",
        bio: "My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.",
        image: expertImg,
    },
    {
        id: 4,
        name: "GUNDERAO MANURKAR",
        bio: "My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.",
        image: expertImg,
    },
];

const ExpertSection = () => {
    return (
        <section id="team" className="w-full bg-white py-14 px-4 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[1440px]">
                {/* Section Heading */}
                <div className="mb-10 text-center lg:mb-12">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 sm:text-sm">
                        OUR TEAM
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#1D6E6A] sm:text-3xl lg:text-4xl">
                        CONTACT OUR EXPERTS!
                    </h2>
                </div>

                {/* 4-column Experts Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                    {EXPERTS.map(({ id, name, bio, image }) => (
                        <article
                            style={{
                                boxShadow:
                                    "0 0 3px 0 rgba(0, 0, 0, 0.19), 0 0 3px 0 rgba(0, 0, 0, 0.19)",
                            }}
                            key={id} className="group flex flex-col overflow-hidden rounded-t-[5px] bg-white ">
                            {/* Portrait Image */}
                            <div className="aspect-[409/370] w-full overflow-hidden bg-gray-100">
                                <img src={image} alt={name} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 shadow-expert
                                grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100" />
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col items-center px-5 py-6 text-center">
                                <h3 className="text-lg font-extrabold uppercase tracking-tight text-[#1D6E6A]">
                                    {name}
                                </h3>
                                <p className="mt-2.5 text-xs leading-relaxed text-gray-700 sm:text-[13px]">
                                    {bio}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ExpertSection;