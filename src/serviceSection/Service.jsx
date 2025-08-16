import React from 'react'
import './Service.css'

export const Service = () => {
  return (
    <div className='main-service'>
            <h1>
                 <span className='our'>Our</span> 
                 <span className='service-1' >Services</span>
            </h1>
            <div className="service-content">
                  <div className="web">
                 <div className="service">
                        <h3>WEB DEVELOPMENT</h3>
                          <p className='infoo'>
                              We create fast, responsive, and secure websites.
                              Our solutions are tailored to match your business goals.
                              From landing pages to complex web apps, we handle it all.
                          </p>
                   </div>
                  </div>
                   <div className="designing">
                 <div className="service">
                        <h3>UI/UX DESIGN</h3>
                          <p className='infoo'>
                              We design clean, modern, and engaging interfaces.
                              Every detail is crafted for a smooth user experience.
                              Our designs help your brand stand out visually.
                          </p>
         </div>
                   </div>
                   <div className="social">
                        <div className="service">
                           <h3>DIGITAL MAARKETING</h3>
                           <p className='infoo'>
                              Reach your audience through targeted ad campaigns.
                              Data-driven strategies to maximize conversions.
                              We help you grow your brand presence online.
                           </p>
                       </div>
                   </div>
                   <div className="Forex">
                 <div className="service">
                        <h3>ELITE FOREX MENTORSHIP</h3>
                          <p className='infoo'>
                                Personalized 1-on-1 guidance to master forex trading with precision.
                                Exclusive strategies, risk management, and mindset coaching.
                                Proven methods with 80%+ accuracy approach for consistent results.
                          </p>
         </div>
                   </div>
            </div>
          
    </div>
  )
}

export default Service