import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer-section bg-[#7b6c48] text-white py-12 px-6 md:px-20 lg:px-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold poppins-bold mb-3">D'LIFE Interiors</h2>
          <p className="text-sm leading-relaxed text-gray-200 poppins-regular">
            Transforming spaces into beautiful living experiences for over two decades.
            From concept to completion, we bring your dream interiors to life with passion and precision.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold poppins-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#home" className="hover:text-yellow-300 transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300 transition-colors">About Us</a></li>
            <li><a href="#projects" className="hover:text-yellow-300 transition-colors">Projects</a></li>
            <li><a href="#contact" className="hover:text-yellow-300 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact & Social Links */}
        <div>
          <h3 className="text-lg font-semibold poppins-semibold mb-3">Get in Touch</h3>
          <p className="text-sm text-gray-200 leading-relaxed mb-3">
            Navi Mumbai, Maharashtra, India<br />
            <span className="block mt-1">Email: info@dlifeinteriors.com</span>
            <span>Phone: +91 98765 43210</span>
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-6 mt-4">
            {/* WhatsApp */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#25D366] transition-colors text-2xl"
            >
              <FaWhatsapp />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/dlifeinteriors/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#E4405F] transition-colors text-2xl"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/30 mt-10 pt-6 text-center text-sm text-gray-200">
        © {new Date().getFullYear()} D'LIFE Interiors. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
