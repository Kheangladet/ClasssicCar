import React, { useState, useEffect } from 'react'
import { heroBanners } from '../Js/Data'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const HeroBanner = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroBanners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const banner = heroBanners[current]

  const prev = () => setCurrent(prev => (prev - 1 + heroBanners.length) % heroBanners.length)
  const next = () => setCurrent(prev => (prev + 1) % heroBanners.length)

  return (
    <div
      className='relative w-full h-[50vh] sm:h-[70vh] md:h-[90vh] bg-cover bg-center transition-all duration-700'
      style={{ backgroundImage: `url(${banner.image})` }}
    >
      {/* Dark overlay */}
      <div className='absolute inset-0 bg-black/60'/>

      {/* Content */}
      <div className='relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 md:px-20'>
        <h1 className='text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-wide'>
          {banner.title}
        </h1>
        <p className='text-sm sm:text-lg md:text-2xl text-gray-300 mt-3 mb-6 max-w-xl'>
          {banner.subtitle}
        </p>
        <button className='w-fit bg-red-600 hover:bg-red-500 text-white font-semibold px-5 sm:px-8 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-all duration-300 hover:scale-105'>
          {banner.cta}
        </button>
      </div>

      {/* Left / Right arrows */}
      <button
        onClick={prev}
        className='absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-all duration-300'
      >
        <FaChevronLeft className='text-sm sm:text-lg'/>
      </button>
      <button
        onClick={next}
        className='absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-all duration-300'
      >
        <FaChevronRight className='text-sm sm:text-lg'/>
      </button>

      {/* Dot indicators */}
      <div className='absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-10'>
        {heroBanners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 sm:h-3 rounded-full transition-all duration-300 
              ${i === current ? 'bg-red-500 w-5 sm:w-6' : 'w-2 sm:w-3 bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroBanner