import React from 'react'
import { FaShieldAlt, FaTrophy, FaHandshake, FaCar } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const stats = [
  { value: '500+', label: 'Cars Sold' },
  { value: '12+', label: 'Years Experience' },
  { value: '98%', label: 'Happy Clients' },
  { value: '50+', label: 'Brands Available' },
]

const values = [
  {
    icon: <FaTrophy className='text-yellow-400 text-3xl'/>,
    title: 'Excellence',
    desc: 'We source only the finest hypercars and supercars from around the world, ensuring every vehicle meets our strict quality standards.'
  },
  {
    icon: <FaShieldAlt className='text-red-500 text-3xl'/>,
    title: 'Trust & Safety',
    desc: 'Every car comes fully inspected, verified, and with complete documentation so you can buy with total confidence.'
  },
  {
    icon: <FaHandshake className='text-blue-400 text-3xl'/>,
    title: 'White Glove Service',
    desc: 'From first enquiry to delivery, our dedicated specialists are with you every step of the way.'
  },
  {
    icon: <FaCar className='text-green-400 text-3xl'/>,
    title: 'Exclusive Inventory',
    desc: 'Access rare and limited-edition vehicles that are simply not available anywhere else on the market.'
  },
]

const Detail = () => {
  return (
    <div className='text-white overflow-x-hidden'>

      {/* Hero Section */}
      <div
        className='relative w-full h-[40vh] sm:h-[50vh] bg-cover bg-center flex items-center justify-center'
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600)` }}
      >
        <div className='absolute inset-0 bg-black/70'/>
        <div className='relative z-10 text-center px-6'>
          <p className='text-red-500 uppercase tracking-widest text-sm font-semibold mb-2'>Who We Are</p>
          <h1 className='text-4xl sm:text-5xl md:text-6xl font-black tracking-wide'>About Us</h1>
          <p className='text-gray-300 mt-3 text-sm sm:text-base max-w-xl mx-auto'>
            The world's most trusted destination for elite supercars and hypercars.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className='bg-[#1a1a1a] py-10 px-6 sm:px-12 md:px-16'>
        <div className='max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center'>
          {stats.map((stat, i) => (
            <div key={i}>
              <h3 className='text-3xl sm:text-4xl font-black text-red-500'>{stat.value}</h3>
              <p className='text-gray-400 text-sm mt-1'>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div className='max-w-[1200px] mx-auto px-6 sm:px-12 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center'>
        <div>
          <p className='text-red-500 uppercase tracking-widest text-sm font-semibold mb-2'>Our Story</p>
          <h2 className='text-3xl sm:text-4xl font-black mb-4'>Born From a Passion for Speed</h2>
          <p className='text-gray-400 text-sm sm:text-base leading-relaxed mb-4'>
            Founded in 2012, Classic Car began as a dream shared by a group of automotive enthusiasts
            who believed that owning a supercar should be an extraordinary experience from start to finish.
          </p>
          <p className='text-gray-400 text-sm sm:text-base leading-relaxed mb-6'>
            Today, we are one of the most respected names in the luxury automotive market, with a curated
            inventory of the world's most coveted machines — from Bugatti and Lamborghini to Ferrari and McLaren.
          </p>
          <NavLink to='/shop'>
            <button className='bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105'>
              View Our Collection
            </button>
          </NavLink>
        </div>
        <div className='rounded-2xl overflow-hidden shadow-2xl h-64 sm:h-80'>
          <img
            src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
            alt='about car'
            className='w-full h-full object-cover hover:scale-105 transition-all duration-500'
          />
        </div>
      </div>

      {/* Values */}
      <div className='bg-[#1a1a1a] py-16 px-6 sm:px-12 md:px-16'>
        <div className='max-w-[1200px] mx-auto'>
          <div className='text-center mb-10'>
            <p className='text-red-500 uppercase tracking-widest text-sm font-semibold mb-2'>Why Choose Us</p>
            <h2 className='text-3xl sm:text-4xl font-black'>Our Core Values</h2>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {values.map((v, i) => (
              <div key={i} className='bg-[#0d0d0d] rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300'>
                <div className='mb-4'>{v.icon}</div>
                <h3 className='text-white font-bold text-lg mb-2'>{v.title}</h3>
                <p className='text-gray-400 text-sm leading-relaxed'>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className='py-16 px-6 sm:px-12 md:px-16 text-center'>
        <div className='max-w-[1200px] mx-auto'>
          <h2 className='text-3xl sm:text-4xl font-black mb-4'>Ready to Find Your Dream Car?</h2>
          <p className='text-gray-400 text-sm sm:text-base mb-8 max-w-lg mx-auto'>
            Browse our exclusive collection and let our specialists guide you to your perfect machine.
          </p>
          <NavLink to='/shop'>
            <button className='bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base'>
              Explore Cars
            </button>
          </NavLink>
        </div>
      </div>

    </div>
  )
}

export default Detail