import React from 'react'
import AskSection from './AskSection'

const Ask = () => {
  return (
    <div className=" w-full ">
      <div 
        className="motion-bg w-full p-5 rounded-2xl" 
        style={{
          '--motion-color-1': '#9fc490',
          '--motion-color-2': '#c0dfa1',
          '--motion-color-3': '#b8e6b8',
          '--motion-color-4': '#a4de6c'
        } as React.CSSProperties}
      >
        <div className="relative z-10 text-white">
         <AskSection/>
        </div>
      </div>
    </div>
  )
}

export default Ask