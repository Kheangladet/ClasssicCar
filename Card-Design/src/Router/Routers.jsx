import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import About from '../pages/About'
import Footer from '../pages/Footer'
import NavBar from '../components/NavBar'

const Routers = () => {
  return (
    <div>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/shop' element={<Shop/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/footer' element={<Footer/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Routers