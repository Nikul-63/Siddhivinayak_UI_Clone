import React, { useState } from 'react';
import bannerImage from '../assets/hero.jpg';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // creating a array object of slides
    const slides = [
        {
            image: bannerImage 
        }, 
        {
            image: bannerImage
        },
    ];

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }
    return (
        <section className="relative w-full overflow-hidden bg-gray-900 h-[450px] sm:h-[550px] md:h-[650px] lg:h-[793px]">
            {/* Background Banner Image */}
            <div className="absolute inset-0 z-0">
                <img src={slides[currentSlide].image} alt="Siddhivinayak Enterprise Industrial Banner" className="h-full w-full object-cover object-center transition-all duration-700 ease-in-out"/>
                {/* Subtle dark gradient overlay so text  is easily readable*/}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
            </div>

            {/* Carousel Navigation Arrows */}
            <button onClick={prevSlide} aria-label="Previous Slide" className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-[#1D6E6A] p-2.5 text-white backdrop-blur-sm transition-all hover:bg-[#1D6E6A] hover:scale-105 active:scale-95 md:left-6">
                <FaChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={nextSlide} aria-label="Next slide" className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-[#1D6E6A] p-2.5 text-white backdrop-blur-sm transition-all hover:bg-[#1D6E6A] hover:scale-105 active:scale-95 md:right-6">
                <FaChevronRight className="h-5 w-5" />
            </button>

            {/* Carousel Navigation Dots */}
            <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)} aria-label={`Go to slide ${index + 1}`} className={`h-1 transition-all duration-300 w-8 bg-[#1D6E6A] hover:bg-white ${currentSlide === index ? "w-8 bg-white" : "bg-[#1D6E6A]"}`}
                    />
                ))}
            </div>
        </section>
    )
}

export default Hero;