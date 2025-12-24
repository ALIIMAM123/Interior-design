import React from 'react'

const DescriptionSection = () => {
  return (
    <div>
        <h2 className='text-3xl md:text-5xl font-bold text-[#7b6c48] poppins-bold mb-6 text-center'>
            D'LIFE Interiors — Interior Designers in Navi Mumbai
          </h2>

          <p className='text-gray-700 text-base md:text-lg leading-relaxed poppins-regular max-w-5xl mx-auto text-justify'>
            Choosing the right interior designer is crucial to achieving your desired outcome.
            Our interior designers in Navi Mumbai understand this importance and are dedicated to
            delivering exceptional results. With over two decades of industry experience, we take pride
            in being one of the leading interior design companies in Navi Mumbai. Our team of the best
            interior designers in Navi Mumbai treats each project with individuality and is dedicated to
            transforming your space into a reflection of your unique style and personality.
          </p>

          <p className='text-gray-700 text-base md:text-lg leading-relaxed poppins-regular max-w-5xl mx-auto text-justify mt-4'>
            Over the years, we have completed <span className='font-semibold text-[#7b6c48]'>12,000+</span> residential
            interior projects in India and have garnered the trust of our clients through our broad range of
            projects that are dedicated to expressing personable and bold designs. D’LIFE specialises in
            residential interior design and decoration — from modular kitchens and living room designs to the
            decoration and furnishing of an entire home, we offer the best experiences with our impeccable
            service and products, better than you could ever have imagined.
          </p>

          {/* Decorative divider */}
          <div className='mt-10 flex justify-center'>
            <div className='h-[3px] w-[100px] bg-[#7b6c48] rounded-full'></div>
          </div>
    </div>
  )
}

export default DescriptionSection
