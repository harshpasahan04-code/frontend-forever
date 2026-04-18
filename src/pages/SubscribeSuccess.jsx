import React from 'react'
import { Link } from 'react-router-dom'
import Title from '../components/Title'

const SubscribeSuccess = () => {
  return (
    <div className='border-t pt-12 pb-20 text-center'>
      <div className='text-2xl'>
        <Title text1={'SUBSCRIPTION'} text2={'CONFIRMED'} />
      </div>

      <p className='text-gray-600 mt-5 max-w-xl mx-auto'>
        Thank you for subscribing. You will now receive updates about new arrivals,
        offers, and special deals from Forever.
      </p>

      <div className='mt-8 flex items-center justify-center gap-4'>
        <Link to='/' className='border border-black px-8 py-3 text-sm hover:bg-black hover:text-white transition-all duration-500'>
          Back to Home
        </Link>
        <Link to='/collection' className='border border-black px-8 py-3 text-sm hover:bg-black hover:text-white transition-all duration-500'>
          View Collection
        </Link>
      </div>
    </div>
  )
}

export default SubscribeSuccess
