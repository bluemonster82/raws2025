import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
    image: string;
    alt: string;
    title?: string;
    description?: string;
};

const slides: Slide[] = [
    {
        image: "/images/hero-1-1.jpg",
        alt: "Rail machinery in action",
        title: "Advanced Rail Equipment",
        description: "Cutting-edge machinery for modern railway maintenance"
    },
    {
        image: "/images/hero-2.jpg",
        alt: "Road-rail excavator",
        title: "Road-Rail Vehicles",
        description: "Versatile equipment for track and terrain"
    },
    {
        image: "/images/hero-3.jpg",
        alt: "Railway construction site",
        title: "Infrastructure Solutions",
        description: "Complete railway infrastructure services"
    },
    {
        image: "/images/hero-4.jpg",
        alt: "Rail maintenance crew",
        title: "Professional Service",
        description: "Expert team delivering quality results"
    }
];

export default function HeroSlideshow() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Auto-advance slides
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
        setIsAutoPlaying(false); // Stop auto-play when user manually navigates
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
    };

    return (
        <div className="relative w-full h-full group">
            {/* Slideshow Container */}
            <div className="relative overflow-hidden rounded-xl shadow-xl h-full">
                {/* Slides */}
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-700 ${
                            index === currentSlide ? "opacity-100" : "opacity-0"
                        }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.alt}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                // Fallback if image doesn't exist
                                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect fill='%23ddd' width='800' height='600'/%3E%3Ctext fill='%23999' font-size='24' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3ERail Machinery%3C/text%3E%3C/svg%3E";
                            }}
                        />
                        
                        {/* Optional: Overlay with title/description */}
                        {slide.title && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                                <h3 className="text-white text-xl font-bold mb-2">
                                    {slide.title}
                                </h3>
                                {slide.description && (
                                    <p className="text-gray-200 text-sm">
                                        {slide.description}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                ))}

                {/* Previous Button */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Dot Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                                ? "bg-white w-8"
                                : "bg-white/50 hover:bg-white/75"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
