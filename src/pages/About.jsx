import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'} />
        <div className="my-10 flex flex-col md:flex-row gap-16">
          <img src={assets.about_img} alt="" className="w-full md:max-w-[450px]" />
          <div className="flex flex-col justify-center gap-6 text-gray-600 md:w-2/4">
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam ullam laboriosam hic neque dicta enim, ut repellat numquam tempora at nihil quam officia ad cupiditate. Numquam asperiores sunt beatae blanditiis!</p>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatibus magnam, consectetur hic aliquid vero sed quia harum pariatur delectus voluptatem.</p>
            <b className='text-gray-800'>Our Mission</b>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, eius? Excepturi molestias non praesentium ipsa laborum facere voluptatem accusantium fuga!</p>
          </div>
        </div>
        <div className="text-4xl py-4">
          <Title text1={'WHY'} text2={'CHOOSE US'}></Title>
        </div>
        <div className="flex flex-col md:flex-row text-sm mb-20">
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Quality Assuarance:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore obcaecati quos consequatur fugiat, aspernatur iure soluta et ratione maiores cupiditate?</p>
          </div>
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Convenience:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore obcaecati quos consequatur fugiat, aspernatur iure soluta et ratione maiores cupiditate?</p>
          </div>
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Exeptional Customer Servie:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore obcaecati quos consequatur fugiat, aspernatur iure soluta et ratione maiores cupiditate?</p>
          </div>
        </div>
        <NewsletterBox/>
      </div>
    </div>
  )
}

export default About