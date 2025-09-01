import React from 'react'
import FeaturedTagRender from './FeaturedTagRender'

const Confidential = () => {
  return (
 <div className="w-full">
       <div 
         className="motion-bg h-full w-full p-5 rounded-2xl" 
         style={{
           '--motion-color-1': '#0466c8',
           '--motion-color-2': '#023e7d',
           '--motion-color-3': '#001845',
           '--motion-color-4': '#002855'
         } as React.CSSProperties}
       >
         <div className="relative z-10 text-white">
           <FeaturedTagRender/>
         </div>
       </div>
     </div>
  )
}

export default Confidential