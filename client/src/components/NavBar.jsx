import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { FaChevronDown } from 'react-icons/fa6';

const NAV_ITEMS = [
    { label: "HOME", href : "#home"}, 
    {
        label: "COMPANY", 
        href: "#company", 
        dropdown: [
            { label: "About us", href: "#about"}, 
            { label: "Our Vision", href: "#vision"},
        ],
    },
    {
        label: "DIVISION", 
        href: "#division", 
        dropdown: [
            {label: "Division 1", href: "#division-1"},
            {label: "Division 2", href: "#division-2"},
        ],
    },
    { label: "MEMBER REGISTRATION", href: "#registration"},
    { label: "SHE POLICY", href: "#she-policy"},
    { label: "GALLERY", href: "#gallery"},
    {
        label: "CAREER",
        href: "#career"
    },
    {
        label: "CONTACT",
        href: "#contact"
    },
];

const NavBar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    return (
        <nav className="w-full bg-white/85 backdrop-blur-sm shadow-sm">
            <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:h-[110px]">
                {/* Left: Logo */}
                <a href="#home" className="flex shrink-0 items-center">
                    <img src={logo} alt="Siddhivinayak Enterprise" className="h-12 w-auto object-contain sm:h-14 lg:h-16" />
                </a>

                {/* Right: Desktop Menu */}
                <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label} className="group relative">
                            <a href={item.href} className="flex items-center gap-1 whitespace-nowrap text-[12px] font-semibold tracking-wide text-gray-800 transition-colors hover:text-[#1D6E6A] xl:text-[13px]">
                                {item.label}
                                {item.dropdown && (
                                    <FaChevronDown className="text-[10px] transition-transform duration-200 group-hover:rotate-180" />
                                )}
                            </a>

                            {/* Hover DropDown */}
                            {item.dropdown && (
                                <ul className="invisible absolute left-0 top-full z-0 mt-2 min-w-[180px] rounded-md bg-white py-2 opacity-0 shadow-lg ring-1 ring-black/5 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                                {item.dropdown.map((sub) => (
                                    <li key={sub.label}>
                                        <a href={sub.href} className="block px-4 py-2 text-[13px]font-medium text-gray-700 transition-colors hover:bg-[#1D6E6A]/10 hover:text-[#1D6E6A]">
                                            {sub.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default NavBar;