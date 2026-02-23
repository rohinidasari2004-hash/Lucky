import { useEffect, useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home Name={"React props"} CollegeName={"Aditya pg College"}/>} />
      <Route path="/Login" element={<Login />} />
      <Route path='*' element={<NotFound />} />
      <Route path="/Signup" element={<Signup />} />
    </Routes>
    </BrowserRouter>
    
  )
}
  
export default App

