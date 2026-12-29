import React, { useState } from 'react';
import { FaChevronDown, FaPhone } from 'react-icons/fa6';

const INITIAL_FORM = {
    region: "",
    industry: "",
    company: "",
    title: "",
    firstName: "",
    lastName: "",
    city: "",
    zip: "",
    phone: "",
    email: "",
    message: "",
    consent: false,
};

const REGIONS = ["India", "Asia Pacific", "Europe", "Middle East", "North America"];

const INDUSTRIES = [
    "Automotive Engineering",
    "Construction",
    "Plastics & Packaging",
    "Electrical & Electronics",
    "Aerospace & Marine",
    "Textiles & Hygiene",
];

const inputClass = "w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-500 outline-none transition-colors focus:border-[#1D6E6A] focus:ring-1 focus:ring-[#1D6E6A]";

const ContactSection = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, vlaue, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev, 
            [name]: type === "checkbox" ? checked : vlaue,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted: ", formData);
        setSubmitted(true);
        setFormData(INITIAL_FORM);
        setTimeout(() => setSubmitted(false), 4000);
    }
    return (
        <section id="contact" className="w-full bg-[#F8F8F8] py-14 px-4 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Left Column: Info & Phone */}
                    <div className="lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 sm:text-sm">
                            GET IN TOUCH
                        </p>
                        <h2 className="mt-1 text-2xl font-extrabold uppercase trackign-tight text-[#1D6E6A] sm:text-3xl lg:text-4xl">
                            SEND US MESSAGE
                        </h2>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                            Please complete all fields marked with * so that we can get back
              to you as soon as possible.
                        </p>

                        {/* Phone callout */}
                        <div className="mt-8 flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1D6E6A] text-white shadow-sm">
                                <FaPhone className="text-lg" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-gray-600">
                                    If you Have Any Questions Call Us On
                                </p>
                                <a href="tel:+919824548916" className="mt-0.5 block text-xs font-extrabold tracking-tight text-[#1D6E6A] transition-opacity hover:opacity-80 sm:text-2xl">
                                    +91 98 24 548916
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <form onSubmit={handleSubmit} className="lg:col-span-7">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {/* Select Region/Lang  */}
                            <div className="relative">
                                <select name="region" value={formData.region} onChange={handleChange} required className={`${inputClass} appearance-none pr-10`}>
                                    <option>Select Region/Land *</option>
                                    {REGIONS.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                                <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-500" />
                            </div>

                            {/* Select Industry */}
                            <div className="relative">
                                <select name="industry" value={formData.industry} onChange={handleChange} required className={`${inputClass} appearance-none pr-10`}>
                                    <option value="">Please Select Your Industry *</option>
                                    {INDUSTRIES.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                                <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-500" />
                            </div>

                            {/* Company & Title */}
                            <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Company" className={inputClass} />

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Title"
                                className={inputClass}
                            />

                            {/* First Name & Last Name */}
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name *" required className={inputClass} />

                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name *" required className={inputClass} />

                            {/* City & ZIP */}
                            <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City *" required className={inputClass} />

                            <input type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="ZIP *" required className={inputClass} />

                            {/* Phone & Email */}
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone *" required className={inputClass} />

                            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email *" required  className={inputClass} />

                            {/* Full-Width Message Textarea */}
                            <div className="sm:col-span-2">
                                <textarea name="message" rows={5} value={formData.message} onChange={handleChange} placeholder="Message *" required className={`${inputClass} resize-y`}/>
                            </div>

                            {/* Consent Checkbox */}
                            <div className="sm:col-span-2">
                                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-600">
                                    <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} className="mt-0.5 h-4 w-4 shrink-0 rounded-full border-gray-300 accent-[#1D6E6A]" />
                                    <span>
                                        Commonly used in aircraft manufacturing due to their ability to form strong bonds with composite materials, metals, and plastics. They also offer resistance to extreme temperature conditions.
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button & Success Message */}
                            <div className="flex flex-wrap items-center gap-4 pt-2 sm:col-span-2">
                                <button type="submit" className="rounded-full bg-[#121212] px-8 py-3 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#1D6E6A]">
                                    Send Message
                                </button>
                                {submitted && (
                                    <span className="text-sm font-medium text-[#1D6E6A]">
                                        Thank you! Your message has been sent.
                                    </span>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactSection;