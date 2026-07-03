import React from 'react'
import Header from '../component/Header'
import Sbody from './Sbody'
import About from './About'
import Facebook from '../assets/Facebook.png'
import Instagram from '../assets/Instagram.png'
import Footer from '../component/Footer'
import Gemini from "../assets/Gemini.png"


function FHeader() {
  return (
    <div>
      <Header/>
      <About 
      img1={Gemini}
      />
      <Sbody/>
      <Footer
      img2={Facebook}
      img3={Instagram}
      />
    </div>
  )
}

export default FHeader