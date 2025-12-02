import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div >
      <div className="flrx flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt="" />
          <p className='w-full sm:w-2/3 text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis, labore. Non laudantium beatae odio magni ab optio ipsum doloremque explicabo enim, officia in officiis fugiat. Excepturi non dolor enim neque.</p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privay Policy</li>
          </ul>
        </div>
        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+91-12-344-55</li>
            <li>contact@shopit.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">Copyright 2025@ shopit.com - All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer