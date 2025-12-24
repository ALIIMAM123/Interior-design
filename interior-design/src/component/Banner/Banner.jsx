import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const BannerSection = () => {
  const slides = [
    {
      image:
        "https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2025/11/interior_designers_in_navi_mumbai_web.jpg",
      title: "Transform Your Space with Style",
      subtitle: "Expert Interior Designers in Navi Mumbai",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
      title: "Luxury Interiors, Timeless Design",
      subtitle: "We bring elegance and comfort to your home",
    },
    {
      image:
        "https://picsum.photos/id/1015/1920/1080",
      title: "Modern Aesthetics, Perfect Craftsmanship",
      subtitle: "Turning your dream space into reality",
    },
  ];



  return (
    <div className="relative w-full h-[650px]">
      <Carousel
        autoPlay
        infiniteLoop
        showStatus={false}
        showThumbs={false}
        interval={2000}
        transitionTime={300}
        swipeable
        emulateTouch
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative h-[450px] flex items-center justify-center text-center">
            {/* Background image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover brightness-75"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-4xl md:text-6xl font-semibold poppins-bold mb-3 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl poppins-regular text-gray-200">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default BannerSection;
