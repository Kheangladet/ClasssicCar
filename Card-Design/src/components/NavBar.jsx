import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/image/logo.png'
import { FaUser, FaTimes, FaEye, FaEyeSlash, FaShoppingCart, FaTrash } from "react-icons/fa";
import { IoMdHelpCircle } from "react-icons/io";
import { HiMenu, HiX } from "react-icons/hi";
import { useCart } from '../CartContext';

// ─── Login Modal ───────────────────────────────────────────────
const LoginModal = ({ onClose, onSwitchToRegister }) => {
  const [showPass, setShowPass] = useState(false)
  return (
    <div className='fixed inset-0 bg-black/70 z-[100] flex items-center justify-center px-4'>
      <div className='bg-[#1a1a1a] rounded-2xl p-8 w-full max-w-md shadow-2xl relative'>
        <button onClick={onClose} className='absolute top-4 right-4 text-gray-400 hover:text-white transition'>
          <FaTimes/>
        </button>
        <h2 className='text-2xl font-black text-white mb-1'>Welcome Back</h2>
        <p className='text-gray-400 text-sm mb-6'>Log in to your ClassicCar account</p>
        <div className='flex flex-col gap-4'>
          <input
            type='email'
            placeholder='Email Address'
            className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
          />
          <div className='relative'>
            <input
              type={showPass ? 'text' : 'password'}
              placeholder='Password'
              className='w-full bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
            <button
              onClick={() => setShowPass(!showPass)}
              className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white'
            >
              {showPass ? <FaEyeSlash/> : <FaEye/>}
            </button>
          </div>
          <div className='flex justify-between items-center text-xs'>
            <label className='flex items-center gap-2 text-gray-400 cursor-pointer'>
              <input type='checkbox' className='accent-red-500'/> Remember me
            </label>
            <span className='text-red-500 hover:underline cursor-pointer'>Forgot password?</span>
          </div>
          <button className='bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105'>
            Log In
          </button>
        </div>
        <p className='text-gray-400 text-sm text-center mt-6'>
          Don't have an account?{' '}
          <span onClick={onSwitchToRegister} className='text-red-500 hover:underline cursor-pointer font-semibold'>
            Register here
          </span>
        </p>
      </div>
    </div>
  )
}

// ─── Register Modal ────────────────────────────────────────────
const RegisterModal = ({ onClose, onSwitchToLogin }) => {
  const [showPass, setShowPass] = useState(false)
  return (
    <div className='fixed inset-0 bg-black/70 z-[100] flex items-center justify-center px-4'>
      <div className='bg-[#1a1a1a] rounded-2xl p-8 w-full max-w-md shadow-2xl relative'>
        <button onClick={onClose} className='absolute top-4 right-4 text-gray-400 hover:text-white transition'>
          <FaTimes/>
        </button>
        <h2 className='text-2xl font-black text-white mb-1'>Create Account</h2>
        <p className='text-gray-400 text-sm mb-6'>Join ClassicCar and explore elite supercars</p>
        <div className='flex flex-col gap-4'>
          <div className='grid grid-cols-2 gap-3'>
            <input
              type='text'
              placeholder='First Name'
              className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
            <input
              type='text'
              placeholder='Last Name'
              className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
          </div>
          <input
            type='email'
            placeholder='Email Address'
            className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
          />
          <input
            type='tel'
            placeholder='Phone Number'
            className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
          />
          <div className='relative'>
            <input
              type={showPass ? 'text' : 'password'}
              placeholder='Create Password'
              className='w-full bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
            />
            <button
              onClick={() => setShowPass(!showPass)}
              className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white'
            >
              {showPass ? <FaEyeSlash/> : <FaEye/>}
            </button>
          </div>
          <label className='flex items-center gap-2 text-gray-400 text-xs cursor-pointer'>
            <input type='checkbox' className='accent-red-500'/>
            I agree to the <span className='text-red-500 hover:underline'>Terms & Conditions</span>
          </label>
          <button className='bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105'>
            Create Account
          </button>
        </div>
        <p className='text-gray-400 text-sm text-center mt-6'>
          Already have an account?{' '}
          <span onClick={onSwitchToLogin} className='text-red-500 hover:underline cursor-pointer font-semibold'>
            Log in here
          </span>
        </p>
      </div>
    </div>
  )
}

// ─── Help Modal ────────────────────────────────────────────────
const HelpModal = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  return (
    <div className='fixed inset-0 bg-black/70 z-[100] flex items-center justify-center px-4'>
      <div className='bg-[#1a1a1a] rounded-2xl p-8 w-full max-w-md shadow-2xl relative'>
        <button onClick={onClose} className='absolute top-4 right-4 text-gray-400 hover:text-white transition'>
          <FaTimes/>
        </button>
        <h2 className='text-2xl font-black text-white mb-1'>Help & Support</h2>
        <p className='text-gray-400 text-sm mb-6'>Our team typically responds within 24 hours</p>
        {submitted ? (
          <div className='text-center py-8'>
            <div className='text-5xl mb-4'>✅</div>
            <h3 className='text-white font-bold text-xl mb-2'>Message Sent!</h3>
            <p className='text-gray-400 text-sm'>Our support team will get back to you shortly.</p>
            <button onClick={onClose} className='mt-6 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2 rounded-lg transition'>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className='grid grid-cols-2 gap-3 mb-6'>
              {[
                { emoji: '📞', label: 'Call Us', sub: '+855 23 456 789' },
                { emoji: '📧', label: 'Email Us', sub: 'info@classiccar.com' },
                { emoji: '💬', label: 'Live Chat', sub: 'Available 9AM-7PM' },
                { emoji: '📍', label: 'Visit Us', sub: 'Phnom Penh, Cambodia' },
              ].map((item, i) => (
                <div key={i} className='bg-[#0d0d0d] rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:border hover:border-red-500 transition'>
                  <span className='text-xl'>{item.emoji}</span>
                  <div>
                    <p className='text-white text-xs font-semibold'>{item.label}</p>
                    <p className='text-gray-400 text-xs'>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className='flex flex-col gap-3'>
              <select className='bg-[#0d0d0d] border border-gray-700 text-gray-400 text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'>
                <option>Select Topic</option>
                <option>Car Inquiry</option>
                <option>Test Drive Booking</option>
                <option>Payment & Financing</option>
                <option>After Sales Service</option>
                <option>Other</option>
              </select>
              <input
                type='text'
                placeholder='Your Name'
                className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition'
              />
              <textarea
                placeholder='Describe your issue or question...'
                rows={3}
                className='bg-[#0d0d0d] border border-gray-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-red-500 transition resize-none'
              />
              <button
                onClick={() => setSubmitted(true)}
                className='bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105'
              >
                Send to Support
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ─── Cart Modal ─────────────────────────────────────────────────
const CartModal = ({ onClose }) => {
  const { cartItems, removeFromCart, updateQty, totalPrice, totalItems } = useCart()
  return (
    <div className='fixed inset-0 bg-black/70 z-[100] flex items-center justify-center px-4'>
      <div className='bg-[#1a1a1a] rounded-2xl p-6 w-full max-w-lg shadow-2xl relative max-h-[85vh] flex flex-col'>
        <button onClick={onClose} className='absolute top-4 right-4 text-gray-400 hover:text-white transition'>
          <FaTimes/>
        </button>
        <h2 className='text-2xl font-black text-white mb-1'>Your Cart</h2>
        <p className='text-gray-400 text-sm mb-5'>{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>

        {cartItems.length === 0 ? (
          <div className='text-center py-12'>
            <FaShoppingCart className='text-5xl text-gray-600 mx-auto mb-4'/>
            <p className='text-gray-400'>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className='flex flex-col gap-4 overflow-y-auto flex-1 pr-1'>
              {cartItems.map(item => (
                <div key={item.id} className='flex items-center gap-4 bg-[#0d0d0d] rounded-xl p-3'>
                  <img src={item.image} alt={item.name} className='w-16 h-12 object-cover rounded-lg'/>
                  <div className='flex-1'>
                    <p className='text-white font-semibold text-sm'>{item.name}</p>
                    <p className='text-yellow-400 text-xs font-bold'>{item.price}</p>
                  </div>
                  <div className='flex items-center gap-2'>
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className='w-6 h-6 rounded bg-gray-700 hover:bg-gray-600 text-white text-sm font-bold transition'
                    >-</button>
                    <span className='text-white text-sm w-4 text-center'>{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className='w-6 h-6 rounded bg-gray-700 hover:bg-gray-600 text-white text-sm font-bold transition'
                    >+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className='text-gray-500 hover:text-red-500 transition ml-1'>
                    <FaTrash className='text-sm'/>
                  </button>
                </div>
              ))}
            </div>
            <div className='border-t border-gray-700 mt-5 pt-4'>
              <div className='flex justify-between items-center mb-4'>
                <span className='text-gray-400 text-sm'>Total</span>
                <span className='text-yellow-400 font-black text-xl'>${totalPrice.toLocaleString()}</span>
              </div>
              <button className='w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105'>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ─── NavBar ────────────────────────────────────────────────────
const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState(null)
  const { totalItems } = useCart()

  return (
    <>
      <div className='fixed top-0 left-0 w-full bg-[#0d0d0d] border-b border-gray-800 z-50 shadow-lg'>
        <div className='max-w-[1500px] mx-auto w-full h-[60px] flex justify-between items-center px-4 md:px-8 lg:px-10'>

          {/* Logo */}
          <div className='flex w-16 sm:w-20'>
            <img src={logo} alt="logo" className='w-full object-cover'/>
          </div>

          {/* Links - desktop */}
          <ul className='hidden md:flex gap-2'>
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/about', label: 'About' },
              { to: '/footer', label: 'Contact' },
            ].map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium tracking-wide transition-all duration-300 text-sm
                    ${isActive ? 'text-red-500 bg-red-500/10' : 'text-gray-300 hover:text-white hover:bg-white/10'}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Buttons - desktop */}
          <div className='hidden md:flex items-center gap-2'>

            {/* Cart */}
            <div
              onClick={() => setModal('cart')}
              className='relative flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all duration-300 w-10 h-9 rounded-lg cursor-pointer'
            >
              <FaShoppingCart className='text-white'/>
              {totalItems > 0 && (
                <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold'>
                  {totalItems}
                </span>
              )}
            </div>

            {/* Log in */}
            <div
              onClick={() => setModal('login')}
              className='flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-all duration-300 px-4 h-9 rounded-lg cursor-pointer'
            >
              <button className='text-white text-sm font-medium'>Log in</button>
              <FaUser className='text-white text-sm'/>
            </div>

            {/* Help */}
            <div
              onClick={() => setModal('help')}
              className='flex items-center gap-2 bg-red-600 hover:bg-red-500 transition-all duration-300 px-4 h-9 rounded-lg cursor-pointer'
            >
              <button className='text-white text-sm font-medium'>Help</button>
              <IoMdHelpCircle className='text-white text-lg'/>
            </div>
          </div>

          {/* Hamburger */}
          <button className='md:hidden text-white text-2xl' onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX/> : <HiMenu/>}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className='md:hidden bg-[#1a1a1a] border-t border-gray-800 px-6 py-4 flex flex-col gap-3'>
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/about', label: 'About' },
              { to: '/footer', label: 'Contact' },
            ].map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm
                  ${isActive ? 'text-red-500 bg-red-500/10' : 'text-gray-300 hover:text-white hover:bg-white/10'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className='flex gap-2 mt-2'>
              <div
                onClick={() => { setModal('cart'); setMenuOpen(false) }}
                className='relative flex items-center justify-center bg-white/10 hover:bg-white/20 transition w-10 h-9 rounded-lg cursor-pointer'
              >
                <FaShoppingCart className='text-white'/>
                {totalItems > 0 && (
                  <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold'>
                    {totalItems}
                  </span>
                )}
              </div>
              <div
                onClick={() => { setModal('login'); setMenuOpen(false) }}
                className='flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-4 h-9 rounded-lg cursor-pointer'
              >
                <span className='text-white text-sm font-medium'>Log in</span>
                <FaUser className='text-white text-sm'/>
              </div>
              <div
                onClick={() => { setModal('help'); setMenuOpen(false) }}
                className='flex items-center gap-2 bg-red-600 hover:bg-red-500 transition px-4 h-9 rounded-lg cursor-pointer'
              >
                <span className='text-white text-sm font-medium'>Help</span>
                <IoMdHelpCircle className='text-white text-lg'/>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {modal === 'login'    && <LoginModal    onClose={() => setModal(null)} onSwitchToRegister={() => setModal('register')} />}
      {modal === 'register' && <RegisterModal onClose={() => setModal(null)} onSwitchToLogin={() => setModal('login')} />}
      {modal === 'help'     && <HelpModal     onClose={() => setModal(null)} />}
      {modal === 'cart'     && <CartModal     onClose={() => setModal(null)} />}
    </>
  )
}

export default NavBar