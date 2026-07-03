import React from 'react'
import {Routes, Route} from "react-router-dom"
import { BrowserRouter } from 'react-router-dom'
import FirstPage from '../second-component/FirstPage'
import FHeader from '../second-component/FHeader'
import TPage from '../third-component/TPage'
import More from '../component/More'
import Minister from "../assets/Minister.jpg"
import Scroll from "../appRoutes/Scroll"

import Ernest from "../assets/Ernest.jpg"
import Dabiri from "../assets/Dabiri.jpg"
import Evans from "../assets/Evans.jpg"
import Emmanuel from "../assets/Emmanuel.jpg"
import Elder from "../assets/Elder.jpg"
import Awoala from "../assets/Awoala.jpg"
import Attah from "../assets/Attah.jpg"
import Happiness from "../assets/Happiness.jpg"
import Onyinye from "../assets/Onyinye.jpg"
import Gerald from "../assets/Gerald.jpg"
import Excel from "../assets/Excel.jpg"
import Wisdom from "../assets/Wisdom.jpg"
import handsome from "../assets/handsome.png"
import beautiful from "../assets/beautiful.png"
import Godswill from "../assets/Godswill.jpg"
import Golden from "../assets/Golden.jpg"
import Wealth from "../assets/Wealth.jpg"
import Inemesit from "../assets/Inemesit.jpg"
import Fortune from "../assets/Fortune.jpg"
import Lydia from "../assets/Lydia.jpg"
import Godwin from "../assets/Godwin.jpg"
import Crystal from "../assets/Crystal.jpg"
import Tamuno from "../assets/Tamuno.jpg"
import Joel from "../assets/Joel.jpg"
import Deborah from "../assets/Deborah.jpg"

function AppRoutes() {
  return (
    <div>
    <BrowserRouter>
      <Scroll/>
        <Routes> 
        <Route path='/' element={<FirstPage/>}></Route>
        <Route path='/about' element={<FHeader/>}></Route>
        <Route path='/contact' element={<TPage/>}></Route>
        <Route path='/more' element={<More img1={Minister}
        img2={Ernest} img3={Dabiri} img4={Evans} img5={Emmanuel} img6={Elder}
        img7={Onyinye} img8={Attah} img9={Happiness} img10={Gerald} img11={Excel}
        img12={Wisdom} imgx={handsome} imgy={beautiful} img13={Godswill}
        img14={Golden} img15={Awoala} img16={Wealth} img17={Inemesit} img18={Fortune}
        img19={Lydia} img20={Godwin} img21={Crystal} img22={Tamuno} img23={Joel}
        img24={Deborah}
        />}></Route>

        </Routes>
        </BrowserRouter>    
    </div>
  )
}

export default AppRoutes