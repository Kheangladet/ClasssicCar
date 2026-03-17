import React, { useState } from 'react'
import { superCars } from '../Js/Data'
import { useCart } from '../CartContext'
import { FaTimes, FaShoppingCart, FaTachometerAlt, FaTag } from 'react-icons/fa'

// ─── Detail Modal ───────────────────────────────────────────────
const DetailModal = ({ car, onClose, onAddToCart }) => {
  return (
    <div className='fixed inset-0 bg-black/80 z-[100] flex items-center justify-center px-4 py-8'>
      <div className='bg-[#1a1a1a] rounded-2xl w-full max-w-2xl shadow-2xl relative overflow-y-auto max-h-[90vh]'>
        
        {/* Close */}
        <button onClick={onClose} className='absolute top-4 right-4 text-gray-400 hover:text-white z-10 transition'>
          <FaTimes className='text-xl'/>
        </button>

        {/* Image */}
        <div className='h-56 sm:h-72 overflow-hidden rounded-t-2xl'>
          <img src={car.image} alt={car.name} className='w-full h-full object-cover hover:scale-105 transition-all duration-500'/>
        </div>

        {/* Content */}
        <div className='p-6 sm:p-8'>
          <span className='text-red-500 uppercase tracking-widest text-xs font-semibold'>{car.brand}</span>
          <h2 className='text-2xl sm:text-3xl font-black text-white mt-1 mb-3'>{car.name}</h2>
          <p className='text-gray-400 text-sm leading-relaxed mb-6'>{car.description}</p>

          {/* Specs */}
          <div className='grid grid-cols-2 gap-4 mb-6'>
            <div className='bg-[#0d0d0d] rounded-xl p-4'>
              <FaTachometerAlt className='text-red-500 mb-2'/>
              <p className='text-gray-400 text-xs'>Top Speed</p>
              <p className='text-white font-bold text-lg'>{car.topSpeed}</p>
            </div>
            <div className='bg-[#0d0d0d] rounded-xl p-4'>
              <FaTag className='text-yellow-400 mb-2'/>
              <p className='text-gray-400 text-xs'>Price</p>
              <p className='text-yellow-400 font-bold text-lg'>{car.price}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className='flex gap-3'>
            <button
              onClick={() => { onAddToCart(car); onClose() }}
              className='flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105'
            >
              <FaShoppingCart/> Add to Cart
            </button>
            <button
              onClick={onClose}
              className='px-6 py-3 rounded-lg border border-gray-600 text-gray-300 hover:text-white hover:border-white transition'
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Card ───────────────────────────────────────────────────────
const Card = () => {
  const { addToCart } = useCart()
  const [selectedCar, setSelectedCar] = useState(null)
  const [toast, setToast] = useState(null)

  const handleAddToCart = (car) => {
    addToCart(car)
    setToast(car.name)
    setTimeout(() => setToast(null), 2500)
  }

  return (
    <div className='min-h-screen bg-[#0d0d0d] px-4 sm:px-8 md:px-16 lg:px-20 py-10 sm:py-16'>

      {/* Toast */}
      {toast && (
        <div className='fixed bottom-6 right-6 z-[200] bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-semibold animate-bounce'>
          ✅ {toast} added to cart!
        </div>
      )}

      {/* Header */}
      <div className='mb-8 sm:mb-10'>
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-wide'>Our Collection</h2>
        <p className='text-gray-400 text-sm sm:text-base mt-2'>Explore the world's most exclusive supercars</p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-8'>
        {superCars.map(car => (
          <div key={car.id} className='bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300 group'>

            {/* Image */}
            <div className='overflow-hidden h-44 sm:h-48 md:h-52'>
              <img src={car.image} alt={car.name} className='w-full h-full object-cover group-hover:scale-110 transition-all duration-500'/>
            </div>

            {/* Body */}
            <div className='p-4 sm:p-5'>
              <span className='text-xs font-semibold text-red-500 uppercase tracking-widest'>{car.brand}</span>
              <div className='flex justify-between items-start mt-1 mb-2 gap-2'>
                <h3 className='text-white font-bold text-lg sm:text-xl leading-tight'>{car.name}</h3>
                <span className='text-yellow-400 font-bold text-sm sm:text-base whitespace-nowrap'>{car.price}</span>
              </div>
              <p className='text-gray-400 text-xs sm:text-sm mb-4 line-clamp-2'>{car.description}</p>

              {/* Speed */}
              <p className='text-gray-500 text-xs mb-4'>
                Top Speed: <span className='text-red-500 font-semibold'>{car.topSpeed}</span>
              </p>

              {/* Buttons */}
              <div className='flex gap-2'>
                <button
                  onClick={() => setSelectedCar(car)}
                  className='flex-1 border border-gray-600 hover:border-white text-gray-300 hover:text-white text-xs sm:text-sm font-semibold py-2 rounded-lg transition-all duration-300'
                >
                  View Detail
                </button>
                <button
                  onClick={() => handleAddToCart(car)}
                  className='flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-semibold py-2 rounded-lg transition-all duration-300 hover:scale-105'
                >
                  <FaShoppingCart className='text-xs'/> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedCar && (
        <DetailModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  )
}

export default Card