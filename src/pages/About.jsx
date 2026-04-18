import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
              <p>Forever was created to make online shopping simple, stylish, and trustworthy. We started with one goal: to bring quality fashion and essentials together in one place so customers can shop easily from anywhere.</p>
              <p>From daily wear to seasonal collections, we carefully select products that combine comfort, quality, and value. Every item in our store is chosen to match modern lifestyle needs and changing trends.</p>
              <b className='text-gray-800'>Our Mission</b>
              <p>Our mission is to deliver a smooth and reliable shopping experience with genuine products, fair prices, and dependable support from order placement to doorstep delivery.</p>
          </div>
      </div>

      <div className=' text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p className=' text-gray-600'>Each product is reviewed for quality, comfort, and finish before it reaches our catalog.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className=' text-gray-600'>Our website is designed for quick browsing, secure checkout, and a hassle-free ordering experience.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p className=' text-gray-600'>We are always ready to help with product queries, order updates, and support whenever you need us.</p>
          </div>
      </div>

      <NewsletterBox/>
      
    </div>
  )
}

export default About
