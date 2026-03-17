import React from 'react'
import NavBar from '../components/NavBar'
import HeroBanner from '../components/HeroBanner'
import Card from '../components/Card'
import Detail from '../components/Detail'
import Info from '../components/Info'

const Home = () => {
  return (
    <div>
      <NavBar/>
      <div className='pt-[60px]'> 
        <HeroBanner/>
      </div>
      <div className='pt-[60px]'>
        <Card/>
      </div>
      <div className='pt-[60px] bg-[#0d0d0d]'>
        <Detail/>
      </div>
      <div>
        <Info/>
      </div>
    </div>
  )
}

export default Home