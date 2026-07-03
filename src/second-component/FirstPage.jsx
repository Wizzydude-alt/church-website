import React from 'react'
import Header from '../component/Header'
import Facebook from '../assets/Facebook.png'
import Instagram from '../assets/Instagram.png'
import First from '../component/First'
import Second from '../component/Second'
import Mickey from '../assets/Mickey.jpg'
import Third from '../component/Third'
import BibleVerses from '../component/BibleVerses'
import Fourth from '../component/Fourth'
import Bank from '../assets/Bank.jpg'
import Footer from '../component/Footer'
import Fifth from '../component/Fifth'
import Sixth from '../component/Sixth'
import Minister from "../assets/Minister.jpg"
import Seventh from '../component/Seventh'
import Ernest from "../assets/Ernest.jpg"
import Dabiri from "../assets/Dabiri.jpg"
import Evans from "../assets/Evans.jpg"


function FirstPage() {
  return (
    <div className='Page'>
        <Header/>
        <First/>
        <Second
        img1={Mickey}
        /> 
        <BibleVerses/>
        <Third/>
        <Fourth 
        img1={Bank}
        />
        <Fifth/>
        <Sixth
        img1={Minister}
        />
          <Seventh
         img1={Minister}
         img2={Ernest}
         img3={Dabiri}
         img4={Evans}
         />
         
         <Footer
         img2={Facebook}
         img3={Instagram}
         /> 
       
    </div>
  )
}

export default FirstPage