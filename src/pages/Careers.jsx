import React from 'react'
import Title from '../components/Title'

const Careers = () => {
  return (
    <div className='border-t pt-10 pb-16'>
      <div className='text-center text-2xl'>
        <Title text1={'CAREERS'} text2={'AT FOREVER'} />
      </div>

      <p className='text-gray-600 text-center max-w-2xl mx-auto mt-6'>
        We are building a passionate team to improve online shopping experiences for everyone.
        If you enjoy solving real customer problems, we would love to hear from you.
      </p>

      <div className='grid md:grid-cols-2 gap-6 mt-10'>
        <div className='border p-6 rounded'>
          <p className='text-xl font-semibold text-gray-800'>Frontend Developer</p>
          <p className='text-gray-600 mt-2'>Build responsive user interfaces and improve site performance.</p>
          <p className='text-gray-500 mt-3 text-sm'>Location: Mohali, Punjab | Type: Full-time</p>
        </div>

        <div className='border p-6 rounded'>
          <p className='text-xl font-semibold text-gray-800'>Backend Developer</p>
          <p className='text-gray-600 mt-2'>Create secure APIs, manage databases, and scale backend systems.</p>
          <p className='text-gray-500 mt-3 text-sm'>Location: Mohali, Punjab | Type: Full-time</p>
        </div>

        <div className='border p-6 rounded'>
          <p className='text-xl font-semibold text-gray-800'>Operations Executive</p>
          <p className='text-gray-600 mt-2'>Coordinate dispatch, delivery follow-ups, and order workflows.</p>
          <p className='text-gray-500 mt-3 text-sm'>Location: Mohali, Punjab | Type: Full-time</p>
        </div>

        <div className='border p-6 rounded'>
          <p className='text-xl font-semibold text-gray-800'>Customer Support Associate</p>
          <p className='text-gray-600 mt-2'>Help customers with product questions, returns, and order updates.</p>
          <p className='text-gray-500 mt-3 text-sm'>Location: Mohali, Punjab | Type: Full-time</p>
        </div>
      </div>

      <div className='text-center mt-10'>
        <p className='text-gray-700'>To apply, contact Harsh on 6239343483.</p>
      </div>
    </div>
  )
}

export default Careers
