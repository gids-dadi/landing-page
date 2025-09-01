import Image from 'next/image'
import React from 'react'

const NavBar = () => {
  return (
    <div className='sm:px-6 md:px-12 lg:px-20'>
      <Image 
      src="/logo.svg" 
      alt="logo" 
      width={100} 
      height={100} 
      className='object-contain'
      />

      
    </div>
  )
}

export default NavBar