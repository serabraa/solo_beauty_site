import React from 'react'
import Header from './components/Header'
import Team from './components/Team'
import Footer from './components/Footer'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Home from './components/Home'

const App =() => {
  return (
    <>
    <Header />
    <Home />


    <Services />
    <Pricing />
    <Team />
    <Reviews />
    <Contact />
    <Footer />
    </>
  )
}

export default  App
