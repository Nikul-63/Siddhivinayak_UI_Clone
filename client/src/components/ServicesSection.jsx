import React from 'react';
import labImg from '../assets/division_img_3.jpg';
import trainingImg from '../assets/division_img_2.jpg';
import decantingImg from '../assets/division_img_1.jpg';
import S1 from '../assets/service_icon_1.png';
import S2 from '../assets/service_icon_2.png';
import S3 from '../assets/service_icon_3.png';
import { FaArrowRight, FaFlask } from 'react-icons/fa6';

const SERVICES = [
    {
        id: 1, 
        title: "LABORATORIES",
        description: "In our laboratories, we combine application-technical tests and analytical investigations with first-class technical expertise. For the testing of adhesives, textil...",
        image1: labImg,
        href: "#laboratories",
        image2: S1,
    },
    {
        id: 2, 
        title: "TECHNICAL TRAINING",
        description: "As an interface between the chemical industry and the processing industry, we feel responsible for sharing our product and practical knowledge with users...",
        image1: trainingImg, 
        href: "#technical-training",
        image2: S2,
    },
    {
        id: 3, 
        title: "DECANTING & CUSTOMIZING",
        description: "More convenience, flexibility and cost-effectiveness when dosing specialty chemicals. We make this possible with our customized refill service. On...",
        image1: decantingImg, 
        href: "#decanting-customizing",
        image2: S3,
    }
]

const ServicesSection = () => {
    return (
        <section id="services" className="w-full bg-white py-12 px-4 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-[1440px]">
                {/* Top Row: Heading (Left) + Description (Right) */}
                <div className="mb-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-800">
                            WHAT WE OFFER
                        </p>
                        <h2 className="mt-1 text-3xl font-extrabold uppercase  tracking-tight text-[#1D6E6A] sm:text-4xl">
                            OUR SERVICES
                        </h2>
                    </div>

                    <div className="lg:col-span-8">
                        <p className="text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                            We offer you innovative solutions and the appropriate services
              around your application: With technical advice and training, we
              support you through know-how transfer in production and
              development. On request, we conduct customer-specific application
              tests in our laboratories and our Adhesive Competence Center. Our
              refill and formulation service enables needs-based quantities and
              creates more flexibility for your processes.
                        </p>
                    </div>
                </div>

                {/* Bottom Row: 3 Service Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
                    {SERVICES.map(({ id, title, description, image1, href, image2}) => (
                        <article key={id} className="group flex flex-col overflow-hidden border border-[#E5E7EB] bg-white transition-shadow duration-300 hover:shadow-md">
                            {/* Card Image */}
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                                <img src={image1} alt={title} className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />

                                {/* Bottom-Left Square Badge */}
                                <div className="absolute bottom-0 left-2 flex h-[80px] w-[80px] items-center justify-center bg-[#1D6E6A] text-white">
                                    <img className="w-[40px] h-[40px]" src={image2} alt="" />
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="text-sm font-extrabold uppercase tracking-wide text-gray-900 sm:text-[15px]">{title}</h3>
                                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{description}</p>
                                <a href={href} aria-label={`Learn more about ${title}`} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gray-700 transition-colors hover:text-[#1D6E6A]">
                                    <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServicesSection;