import React from 'react'
import "./Navbar.css";

export const nav = () => {
  return (
    <div>
     
        <ul>
            <li>Home</li>
            <li>About</li>
            <li onClick={() => {
                 document.querySelector('.main-service').scrollIntoView({behavior:"smooth"});
            }} >
                Services
              </li>
            <li>Contact us</li>
        </ul>
    </div>
  )
}

export default nav
