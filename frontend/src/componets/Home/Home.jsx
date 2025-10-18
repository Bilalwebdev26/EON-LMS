import React from 'react'
import Header from '../common/Header'
import ThearpyListing from './ThearpyListing'
import Starting from './Starting'
import WaveSVG from '../common/WaveSVG'
import Footer from '../common/Footer'

const Home = () => {
  return (
    <div className=''>
        <Header/>
        <Starting/>
        <ThearpyListing/>
        <WaveSVG/>
        <Footer/>
    </div>
  )
}

export default Home