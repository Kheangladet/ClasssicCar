import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const Info = () => {
  return (
    <div className='bg-[#0d0d0d] text-white overflow-x-hidden'>

      {/* Contact + Map Section */}
      <div className='max-w-[1200px] mx-auto px-6 sm:px-12 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-start'>
        
        {/* Contact Info */}
        <div>
          <p className='text-red-500 uppercase tracking-widest text-sm font-semibold mb-2'>Get In Touch</p>
          <h2 className='text-3xl sm:text-4xl font-black mb-6'>Contact Us</h2>

          <div className='flex flex-col gap-5'>
            <div className='flex items-start gap-4'>
              <FaMapMarkerAlt className='text-red-500 text-xl mt-1'/>
              <div>
                <p className='font-semibold text-white'>Our Showroom</p>
                <p className='text-gray-400 text-sm'>Street 271, Phnom Penh, Cambodia</p>
              </div>
            </div>
            <div className='flex items-start gap-4'>
              <FaPhone className='text-red-500 text-xl mt-1'/>
              <div>
                <p className='font-semibold text-white'>Phone</p>
                <p className='text-gray-400 text-sm'>+855 23 456 789</p>
              </div>
            </div>
            <div className='flex items-start gap-4'>
              <FaEnvelope className='text-red-500 text-xl mt-1'/>
              <div>
                <p className='font-semibold text-white'>Email</p>
                <p className='text-gray-400 text-sm'>info@classiccar.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='mt-8 flex flex-col gap-3'>
            <h3 className='text-lg font-bold mb-1'>Send Us a Message</h3>
            <input
              type='text'
              placeholder='Your Name'
              className='bg-[#1a1a1a] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
            <input
              type='email'
              placeholder='Your Email'
              className='bg-[#1a1a1a] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
            <textarea
              placeholder='Your Message'
              rows={4}
              className='bg-[#1a1a1a] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition resize-none'
            />
            <button className='bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 w-fit'>
              Send Message
            </button>
          </div>
        </div>

        {/* Google Map */}
        <div className='rounded-2xl overflow-hidden shadow-2xl h-[400px] sm:h-[500px] w-full'>
          <iframe
            title='Classic Car Phnom Penh'
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62540.051995!2d104.8921!3d11.5564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9aa78f588e1f3c5!2sPhnom%20Penh%2C%20Cambodia!5e0!3m2!1sen!2s!4v1234567890'
            width='100%'
            height='100%'
            style={{ border: 0 }}
            allowFullScreen
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        </div>
      </div>

      {/* Footer */}
      <div className='bg-[#1a1a1a] border-t border-gray-800'>
        <div className='max-w-[1200px] mx-auto px-6 sm:px-12 md:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>

          {/* Brand */}
          <div>
            <h3 className='text-2xl font-black text-white mb-3'>Classic<span className='text-red-500'>Car</span></h3>
            <p className='text-gray-400 text-sm leading-relaxed'>
              The world's most trusted destination for elite supercars and hypercars. Experience luxury like never before.
            </p>
            <div className='flex gap-4 mt-5'>
              <FaFacebook className='text-gray-400 hover:text-white text-xl cursor-pointer transition'/>
              <FaInstagram className='text-gray-400 hover:text-red-500 text-xl cursor-pointer transition'/>
              <FaTwitter className='text-gray-400 hover:text-white text-xl cursor-pointer transition'/>
              <FaYoutube className='text-gray-400 hover:text-red-500 text-xl cursor-pointer transition'/>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-white font-bold mb-4 uppercase tracking-widest text-sm'>Quick Links</h4>
            <ul className='flex flex-col gap-2'>
              {[
                { to: '/', label: 'Home' },
                { to: '/shop', label: 'Shop' },
                { to: '/about', label: 'About' },
                { to: '/footer', label: 'Contact' },
              ].map(link => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className='text-gray-400 hover:text-red-500 text-sm transition'
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className='text-white font-bold mb-4 uppercase tracking-widest text-sm'>Our Brands</h4>
            <ul className='flex flex-col gap-2'>
              {['Bugatti', 'Lamborghini', 'Ferrari', 'McLaren', 'Porsche'].map(brand => (
                <li key={brand} className='text-gray-400 hover:text-red-500 text-sm cursor-pointer transition'>
                  {brand}
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className='text-white font-bold mb-4 uppercase tracking-widest text-sm'>Opening Hours</h4>
            <ul className='flex flex-col gap-2 text-sm text-gray-400'>
              <li className='flex justify-between'><span>Mon - Fri</span><span className='text-white'>9AM - 7PM</span></li>
              <li className='flex justify-between'><span>Saturday</span><span className='text-white'>10AM - 5PM</span></li>
              <li className='flex justify-between'><span>Sunday</span><span className='text-red-500'>Closed</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className='border-t border-gray-800 py-5 px-6 text-center text-gray-500 text-xs'>
          © {new Date().getFullYear()} ClassicCar. All rights reserved. | Phnom Penh, Cambodia
        </div>
      </div>

    </div>
  )
}

export default Info