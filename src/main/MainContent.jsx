import React from 'react'
import './MainContent.css'

export const MainContent = () => {
  return (
    <div className='main-info'>
        <h1 className='heading'>
            Welcome To our Service Page
        </h1>
         <p className='info'>
             We take pride in delivering top-quality       solutions     tailored to your needs.  
             Our team combines creativity, precision, and passion to ensure every project  
             exceeds expectations. From the very first consultation to the final delivery,  
             we focus on making your experience seamless and satisfying. 
          </p>
            <h4 className='feed'>What our customers say</h4>

          <p className='feedback'>
               "The service was exceptional! Every detail    was handled with care, and the  
               results spoke for themselves. Highly recommended!"
           </p>
    </div>
  )
}

export default MainContent