import React from 'react';
import Partner1 from '../assets/partner1.jpg';
import Partner2 from '../assets/partner2.jpg';
import Partner3 from '../assets/partner3.jpg';
import Partner4 from '../assets/partner4.jpg';
import Partner5 from '../assets/partner5.jpg';
import Partner6 from '../assets/partner6.jpg';
import Partner7 from '../assets/partner7.jpg';
import Partner8 from '../assets/partner8.jpg';

const PARTNERS = [
    { id: 1, name: "BASF", logo: Partner1},
    { id: 2, name: "Dow", logo: Partner2},
    { id: 3, name: "DuPont", logo: Partner3},
    { id: 4, name: "Merck", logo: Partner4},
    { id: 5, name: "Henkel", logo: Partner5},
    { id: 6, name: "Partner 7", logo: Partner6},
    { id: 7, name: "Songwon", logo: Partner7},
    { id: 8, name: "Partner 8", logo: Partner8}
];

const PartnerSection = () => {
    return (
        <section id="partners" className="w-full bg-white py-14 px-4 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column: Heading */}
                    <div className="lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 sm:text-sm">PARTNERS</p>
                        <h2 className="mt-1 text-2xl font-extrabold uppercase leading-tight tracking-tight text-[#1D6E6A] sm:text-3xl lg:text-4xl">OUR PARTNERS IN
                            <br className="hidden lg:block" /> INDIA
                        </h2>
                    </div>

                    {/* Right Column:  */}
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
                            {PARTNERS.map(({ id, name, logo}) => (
                                <div key={id} className="mx-auto flex aspect-square w-full max-w-[170px] ites-center justify-center rounded-full border-2 border-[#D2D6E7] bg-white p-5 transition-all duration-300 hover:border-[#1D6E6A] hover:shadow-md">
                                    <img src={logo} alt={name} className="h-[100px] w-[100px] mt-[0.5rem] flex items-center justify-center" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PartnerSection;