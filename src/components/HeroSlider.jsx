import React, { useState, useEffect } from 'react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Big Summer Sale!",
      subtitle: "Get up to 50% off on all electronics.",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200",
      color: "bg-blue-600"
    },
    {
      id: 2,
      title: "New Fashion Arrival",
      subtitle: "Discover the latest trends in clothing.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      color: "bg-purple-600"
    }
  ];

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[400px] overflow-hidden rounded-2xl mb-10 shadow-lg">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={slide.image} className="w-full h-full object-cover" alt={slide.title} />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-12 text-white">
            <h2 className="text-5xl font-black mb-4 animate-bounce">{slide.title}</h2>
            <p className="text-xl mb-6">{slide.subtitle}</p>
            <button className="bg-white text-black font-bold px-8 py-3 rounded-full w-fit hover:bg-blue-500 hover:text-white transition">
              Shop Now
            </button>
          </div>
        </div>
      ))}
      
      {/* Dots Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`w-3 h-3 rounded-full ${i === currentSlide ? 'bg-white' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;