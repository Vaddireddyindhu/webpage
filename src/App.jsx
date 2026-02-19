import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Homepage'
import TrendingProducts from './trending products'
import Navbar from './navbar'
import Footer from './footer'
import productsData from './props'

function App() {


  return (
    <>

      <Navbar />
      <Home />
      <TrendingProducts products={productsData} />
      <Footer />

    </>
  )
}

export default App
