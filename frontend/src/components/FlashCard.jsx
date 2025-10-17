import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const FlashCard = () => {

    useGSAP(() => {
        gsap.from("#flash h3",{
            y:100,
            opacity:0,
            stagger:0.1,
            delay:0.3,
        })

    })

  return (
    <div className='w-screen h-screen bg-white text-indigo-400 text-5xl font-bold flex items-center justify-center'>
      <div className='overflow-hidden flex' id='flash'>
        <h3>M</h3>
        <h3>Y</h3>
        <span className='m-2'> </span>
        <h3>W</h3>
        <h3>E</h3>
        <h3>B</h3>
        <h3>S</h3>
        <h3>I</h3>
        <h3>T</h3>
        <h3>E</h3>
      </div>
    </div>
  )
}

export default FlashCard
