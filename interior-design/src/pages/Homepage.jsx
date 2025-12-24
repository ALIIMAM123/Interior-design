import React from "react";
import Navbar from "../component/Navbar/Navbar";
import BannerSection from "../component/Banner/Banner";
import DescriptionSection from "../component/DescriptionSection/DescriptionSection";
import DesignSolutionSection from "../component/DesignSolutionSection/DesignSolutionSection";
import InteriorGrid from "../component/InteriorGridDesign/InteriorGrid";
import HowWeWorkSection from "../component/HowWeWorkSection/HowWeWorkSection";
import Footer from "../component/Footer/Footer";
import { FaWhatsapp } from "react-icons/fa";

const Homepage = () => {
  return (
    <div className="homepage_container bg-[#f5efe0] min-h-screen relative">
      {/* Navbar */}
      <div className="mb-6 h-[95px]">
        <Navbar />
      </div>

      {/* Scrollable Body */}
      <div className="overflow-y-auto">
        {/* Hero / Banner Section */}
        <div className="mt-0 h-[450px] overflow-hidden">
          <BannerSection />
        </div>

        {/* Description */}
        <div className="bg-white py-16 px-6 md:px-20 lg:px-32 text-center md:text-left">
          <DescriptionSection />
        </div>

        {/* Design Solutions */}
        <div className="packages-section bg-[#f5efe0] py-20 px-6 md:px-20 lg:px-32">
          <DesignSolutionSection />
        </div>

        {/* Interior Gallery Grid */}
        <div className="interior-gallery-section bg-white py-20 px-6 md:px-16 lg:px-24">
          <InteriorGrid />
        </div>

        {/* How We Work */}
        <div className="how-we-work-section">
          <HowWeWorkSection />
        </div>

        {/* Footer */}
        <div className="footer-section">
          <Footer />
        </div>
      </div>

      {/* 🌿 Floating WhatsApp Button */}
      <div className="group fixed bottom-6 right-6 z-50">
        {/* Tooltip */}
        <div className="absolute bottom-16 right-0 bg-[#7b6c48] text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
          Chat with us
        </div>

        {/* WhatsApp Icon */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
        >
           <div className="bg-[#25D366] p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer flex items-center justify-center">
            <FaWhatsapp className="text-white text-3xl"
            />
          </div>
        </a>
      </div>
    </div>
  );
};

export default Homepage;
