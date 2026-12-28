import React from 'react';
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone, FaXTwitter } from "react-icons/fa6";

const ContactBar = () => {
    return (
        <div className="w-full bg-[#1D6E6A] text-white">
            <div className="mx-auto flex min-h-[56px] max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:min-h-[64px] sm:px-8">
                {/* Left: Phone & Email */}
                <div className="flex flex-wrap items-center gap-4 text-sm sm:gap-8 sm:text-[15px]">
                    <a href="tel:+919824548916" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                        <FaPhone className="text-[16px]"/>
                    <span>+91 98245 48916</span>
                    </a>

                    <a href="mailto:info@siddhivinayakind80.com"
            className="flex items-center gap-2 transition-opacity hover:opacity-80">
                        <FaEnvelope className="text-[16px]" />
                        <span>info@siddhivinayakind80.com</span>
                    </a>
                </div>
                {/* Right: Social Icons */}
                <div className="flex items-center gap-4 text-[16px]">
                    <a href="#" aria-label="Facebook" className="transition-opacity hover:opacity-80">
                        <FaFacebookF />
                    </a>
                    <a href="#" aria-label="Instagram" className="transition-opacity hover:opacity-80">
                        <FaInstagram />
                    </a>
                    <a href="#" aria-label="LinkedIn" className="transition-opacity hover:opacity-80">
                        <FaLinkedinIn />
                    </a>
                    <a href="#" aria-label="X" className="transition-opacity hover:opacity-80">
                        <FaXTwitter />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ContactBar;