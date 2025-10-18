import React from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './pages/homepage'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/' element={<Homepage/>}/>
    </Routes>
    </BrowserRouter>
    </>
   
  )
}

export default App