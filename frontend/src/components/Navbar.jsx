import React from 'react'
import {Link005} from "../components/ui/skiper-ui/skiper40";

const Navbar = () => {
  return (
    <div className='w-[90%] flex items-center justify-between px-8 py-2 bg-indigo-400 rounded-2xl'>
      <div>
        <h1 className='font-bold text-1xl text-white'>My Website</h1>
      </div>
      <div className='bg-white text-indigo-600 cursor-pointer rounded-2xl overflow-hidden duration-300'>
      <Link005 to="/">
        <h1 className='font-semibold text-[12px]  px-2 py-2'>
        OUR PRODUCTS
        </h1>
      </Link005>
      </div>
    </div>
  )
}

export default Navbar
