import React from 'react';
import maintenanceBg from '../assets/maintenance_banner.jpg';
import cleaningIcon from '../assets/maintenance_icon1.png';
import dismantlingIcon from '../assets/maintenance_icon2.png';
import reconditioningIcon from '../assets/maintenance_icon3.png';
import assemblyIcon from '../assets/maintenance_icon4.png';

const MAINTENANCE_STEPS = [
    { id: 1, title: "CLEANING", icon: cleaningIcon},
    { id: 2, title: "DISMANTLING", icon: dismantlingIcon},
    { id: 3, title: "RECONDITIONING", icon: reconditioningIcon },
    { id: 4, title: "ASSEMBLY", icon: assemblyIcon },
];

const MaintenanceProducts = () => {
    return (
        <section className="relative w-full overflow-hidden bg-[#1D6E6A] py-14 px-4 text-white sm:px-8 lg:py-20">
            {/* Subtle Background Image */}
            <img src={maintenanceBg} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.08]" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-[1440px] text-center">
                {/* Heading */}
                <h2 className="text-2xl font-extrabold uppercase tracking-wide sm:text-3xl lg:text-4xl">
                    MAINTENANCE PRODUCTS
                </h2>

                {/* 4-step Icon Row with Connecting Line */}
                <div className="relative mx-auto mt-12 max-w-[1200px]">
                    {/* Horizontal connecting line */}
                    <div aria-hidden="true" className="absolute left-0 right-0 top-[44px] hidden h-[1px] bg-white/40 md:block" />

                    <div className="relative z-10 grid grid-cols-2 gap-y-10 gap-x-6 md:grid-cols-4 md:gap-8">
                        {MAINTENANCE_STEPS.map(({ id, title, icon}) => (
                            <div key={id} className="flex flex-col items-center">
                                {/* White circle icon badge */}
                                <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 hover:scale-105">
                                    <img src={icon} alt={title} className="h-11 w-11 object-contain" />
                                </div>
                                {/* step label */}
                                <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-white sm:text-sm">
                                    {title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Description */}
                <p className="mx-auto mt-12 max-w-[1150px] text-sm leading-relaxed text-white/90 sm:text-[15px]">
          In the maintenance process of capital goods, time is one of the most
          important factors. It is therefore all the more important to select
          the right chemical agent. For example, selecting an efficient cleaner
          from Bonderite can save up to 20% time when steaming down chassis
          before disassembling components. In assembly, you must be able to rely
          on proven products that are designed for a wide range of applications.
        </p>
            </div>
        </section>
    )
}

export default MaintenanceProducts;