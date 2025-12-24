import React from 'react'

const HowWeWorkSection = () => {
  return (
    <div>
         <div className="how-we-work-section bg-white py-20 px-6 md:px-16 lg:px-24">
  <h2 className="text-3xl md:text-5xl font-bold text-[#7b6c48] text-center poppins-bold mb-16">
    How We Work
  </h2>

  {/* Row 1 — Text Left / Image Right */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
    {/* Left Content */}
    <div className="poppins-regular text-gray-700 order-2 md:order-1">
      <h3 className="text-2xl md:text-3xl font-semibold text-[#7b6c48] mb-4">
        Step 1 — Understanding Your Vision
      </h3>
      <p className="text-base md:text-lg leading-relaxed">
        Our team begins by understanding your needs, style, and aspirations.
        We discuss your space, functionality, and preferences to build a clear concept
        that reflects your personality and lifestyle.
      </p>
    </div>

    {/* Right Image */}
    <div className="order-1 md:order-2">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Client Consultation"
        className="w-full h-80 object-cover rounded-2xl shadow-lg"
      />
    </div>
  </div>

  {/* Row 2 — Image Left / Text Right */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    {/* Left Image */}
    <div className="order-1">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Design Planning"
        className="w-full h-80 object-cover rounded-2xl shadow-lg"
      />
    </div>

    {/* Right Content */}
    <div className="poppins-regular text-gray-700 order-2">
      <h3 className="text-2xl md:text-3xl font-semibold text-[#7b6c48] mb-4">
        Step 2 — Designing & Execution
      </h3>
      <p className="text-base md:text-lg leading-relaxed">
        Once the vision is set, our designers bring it to life through detailed plans,
        3D visualizations, and material selection. We ensure flawless project execution
        with continuous supervision and attention to detail.
      </p>
    </div>
  </div>
         </div>
    </div>
  )
}

export default HowWeWorkSection
