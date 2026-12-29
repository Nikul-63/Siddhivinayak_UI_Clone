import React from 'react';
import adhesivesDiagram from '../assets/home.jpg';

const ADHESIVE_PARAGRAPH = [
    {
        id: 1,
        lead: null, 
        text: "Known for their strong bond and durability, epoxy adhesives are widely used in automotive assembly for bonding metal, plastic, and glass parts. They provide high shear strength and resistance to vibrations, making them ideal for structural parts.",
    },
    {
        id: 2, 
        lead: "Polyurethane Adhesives:",
        text: " Flexible and impact-resistant, polyurethane adhesives are used in automotive body parts, windsheild bonding, and interior trim.",
    },
    {
        id: 3, 
        lead: "Acrylic Adhesives:",
        text: " These are used for quick assembly and bonding of automotive parts, providing strong and durable bonds.",
    },
];

const AdhesiveSection = () => {
    return (
        <section className="w-full bg-white py-12 px-4 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 items-center gap-8 rounded-[16px] lg:grid-cols-12 lg:gap-12">
                    {/*  Left: Diagram Image */}
                    <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-[12px] bg-white">
                            <img src={adhesivesDiagram} alt="" className="aspect-[655/365] h-full w-full object-contain"/>
                        </div>
                    </div>

                    {/* Right: Heading + Paragraphs */}
                    <div className="lg:col-span-7">
                        <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight text-black sm:text-3xl lg:text-4xl">
                            ADHESIVES FOR YOUR <br className="hidden sm:block" /> INDUSTRIAL APPLICATION
                        </h2>

                        <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-800 sm:text-[15px]">
                            {ADHESIVE_PARAGRAPH.map(({ id, lead, text}) => (
                                <p key={id}>
                                    {lead && (
                                        <span className="font-semibold text-gray-900">{lead}</span>
                                    )}
                                    {text}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AdhesiveSection;