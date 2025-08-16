import React from 'react'
import Navbar from './components/Navbar'
import MainContent from './main/MainContent'
import Service from './serviceSection/Service'


const  App = () => {
  return (
    <div>
       <Navbar/>
       <MainContent/>
       <Service/>
    </div>
    
  )
}

export default App