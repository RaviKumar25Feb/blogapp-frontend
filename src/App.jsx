import React from 'react'
import Home from './pages/Home'
import {Routes, Route} from "react-router-dom"
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BlogDetails from './pages/BlogDetails'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/slug/:slug' element={<BlogDetails />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App