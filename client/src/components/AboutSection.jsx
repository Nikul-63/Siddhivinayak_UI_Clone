import React from 'react';
import img4 from '../assets/division_img_4.jpg';

const BRAND_NAME = "Siddhivinayak Enterprise";

const ABOUT_PARAGRAPHS = [
  `${BRAND_NAME} serves as a trusted distributor and solutions provider, combining advanced technological offerings from industry leaders with decades of expertise in process and application technologies. We align with emerging market trends, delivering innovative solutions to businesses for over 10 years. Evolving from a family-run enterprise to a global presence, we are proud to have earned the trust of leading chemical companies like BASF, DuPont, Dow, Henkel, and Huntsman. Our commitment to quality and innovation defines our solutions and services.`,
  `${BRAND_NAME} offers specialized solutions for industries such as automotive engineering, construction, plastics, electrical, aerospace, marine, footwear and cabinet manufacturing, wind energy, packaging, and hygiene and material protection for textiles and plastics.`,
  `Our diverse portfolio includes a wide range of products such as adhesives, sealants, composite materials, resins, electronic casting and potting compounds, lubricant additives, packaging and labeling adhesives, as well as additives for hygiene and material protection.`,
];

function renderHighlightedText(text){
    const parts = text.split(BRAND_NAME);

    return parts.map((part, idx) => (
        <span key={idx}>
            {part}
            {idx < parts.length - 1 && (
                <span className="font-bold text-[#1D6E6F]">{BRAND_NAME}</span>
            )}
        </span>
    ))
}

const AboutSection = () => {
    return (
        <section id="about" className="w-full bg-white py-12 px-4 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Left */}
                    <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-sm bg-gray-100 shadow-sm">
                            <img src={img4} alt="Siddhivinayak Enterprise team reviwing technical documents" className="aspect-[531/610] h-full w-full object-cover object-top" />
                        </div>
                    </div>

                    {/* Right */}
                    <div className="lg:col-span-7">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6E6A] sm:text-sm">
                            WELCOME TO
                        </p>
                        <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#1D6E6A] sm:text-3xl lg:text-4xl">
                            SIDDHIVINAYAK ENTERPRISE
                        </h2>

                        <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                            {ABOUT_PARAGRAPHS.map((text, index) => (
                                <p key={index}>{renderHighlightedText(text)}</p>
                            ))}
                        </div>

                        <div className="mt-7">
                            <a href="#company" className="inline-block rounded-full bg-[#010101] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1D6E6A]">
                                Read More
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection;