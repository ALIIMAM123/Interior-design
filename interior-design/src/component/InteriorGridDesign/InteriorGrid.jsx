import React from 'react'

const InteriorGrid = () => {
  return (
    <div>
       <h2 className="text-3xl md:text-5xl font-bold text-[#7b6c48] text-center poppins-bold mb-12">
    Explore Our Interior Spaces
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[250px] gap-4">
    {/* Item 1 - Living Room */}
    <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer md:col-span-2 md:row-span-2">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
        alt="Living Room"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#7b6c48]/70 transition-all duration-500"></div>
      <h3 className="absolute inset-0 flex items-center justify-center text-2xl md:text-3xl font-semibold text-white poppins-semibold transition-colors duration-500 group-hover:text-yellow-100">
        Living Room
      </h3>
    </div>

    {/* Item 2 - Bedroom */}
    <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer md:row-span-1">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Bedroom"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#7b6c48]/70 transition-all duration-500"></div>
      <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white poppins-semibold transition-colors duration-500 group-hover:text-yellow-100">
        Bedroom
      </h3>
    </div>

    {/* Item 3 - Dining */}
    <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer md:row-span-2">
      <img
        src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1920&q=80"
        alt="Dining Area"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#7b6c48]/70 transition-all duration-500"></div>
      <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white poppins-semibold transition-colors duration-500 group-hover:text-yellow-100">
        Dining Area
      </h3>
    </div>

    {/* Item 4 - Lounge */}
    <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer md:col-span-1">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Lounge"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#7b6c48]/70 transition-all duration-500"></div>
      <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white poppins-semibold transition-colors duration-500 group-hover:text-yellow-100">
        Lounge
      </h3>
    </div>

    {/* Item 5 - Workspace */}
    <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer md:col-span-2">
      <img
        src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1920&q=80"
        alt="Workspace"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#7b6c48]/70 transition-all duration-500"></div>
      <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white poppins-semibold transition-colors duration-500 group-hover:text-yellow-100">
        Workspace
      </h3>
    </div>
  </div>
    </div>
  )
}

export default InteriorGrid
