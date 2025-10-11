import Image from 'next/image'
import React from 'react'

const Photo = () => {
  return (
    <div className='grid grid-cols-2'>
      <div className="relative">
        <Image src="/images/p5.jpeg" alt="Photo" width={1000} height={1000} />
        <div className="absolute md:top-4 top-1 md:left-4 left-1 flex flex-col justify-center items-start text-white">
          <h2 className="text-[10px] md:text-4xl text-black font-regular">NEW SETS</h2>
          <p className="text-[10px] md:text-lg text-black">SHOP NOW</p>
        </div>
      </div>
      <div className="relative">
        <Image src="/images/p6.jpeg" alt="Photo" width={1000} height={1000} />
        <div className="absolute md:top-4 top-1 md:left-4 left-1 flex flex-col justify-center items-start text-black">
          <h2 className="text-[10px] md:text-4xl text-black font-regular">NEW CLOTHING</h2>
          <p className="text-[10px] md:text-lg text-black">SHOP NOW</p>
        </div>
      </div>
    </div>
  )
}

export default Photo