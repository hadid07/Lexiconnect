import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import Authentication from './Pages/Authentication'
import Home from './Pages/Home'
import Messages from './Pages/Messages'
import Appointments from './Pages/Appointments'
import Transactions from './Pages/Transactions'
import Profile from './Pages/Profile'

function App() {

  return (
    <>
      
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path='/auth' element={<Authentication/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/messages' element={<Messages/>}/>
          <Route path='/appointments' element={<Appointments/>}/>
          <Route path='/transactions' element={<Transactions/>}/>
          <Route path='/profile' element={<Profile/>}/>

        </Routes>
      
    </>
  )
}

export default App
