import React from 'react'

const DesignSolutionSection = () => {
  return (
    <div>
      <h2 className="text-3xl md:text-5xl font-bold text-[#7b6c48] text-center poppins-bold mb-12">
    Our Interior Design Solutions
  </h2>

  <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12 text-base md:text-lg poppins-regular">
    We offer a wide range of custom interior design services to help you build the home of your dreams.
    Whether it's your living room, kitchen, or an entire home renovation, we provide complete solutions
    tailored to your lifestyle and personality.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
    {/* Card 1 */}
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
        alt="Living Room Design"
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-[#7b6c48] poppins-semibold mb-3">
          Living Room Design
        </h3>
        <p className="text-gray-700 text-base poppins-regular leading-relaxed">
          Elegant and comfortable living room interiors designed to reflect your lifestyle.
          From modular furniture to lighting and decor — we handle every detail with precision.
        </p>
      </div>
    </div>

    {/* Card 2 — updated image */}
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Modular Kitchen"
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-[#7b6c48] poppins-semibold mb-3">
          Modular Kitchen
        </h3>
        <p className="text-gray-700 text-base poppins-regular leading-relaxed">
          Our modular kitchen designs combine smart functionality with modern aesthetics,
          creating spaces that are both stylish and practical for everyday use.
        </p>
      </div>
    </div>

    {/* Card 3 — updated image */}
  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out overflow-hidden">
  <img
    src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80
"
    alt="Bedroom Interior"
    className="w-full h-56 object-cover"
  />
  <div className="p-6">
    <h3 className="text-2xl font-semibold text-[#7b6c48] poppins-semibold mb-3">
      Bedroom Interiors
    </h3>
    <p className="text-gray-700 text-base poppins-regular leading-relaxed">
      Cozy, luxurious, and personalized bedroom interiors to help you relax and rejuvenate.
      Experience comfort blended with timeless design elements.
    </p>
  </div>
</div>
  </div>
    </div>
  )
}

export default DesignSolutionSection
