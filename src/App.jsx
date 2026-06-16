import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";
import LandingPage from './pages/landing'
import Authentication from './pages/authentication'
import Home from './pages/home.jsx'
import { Authprovider } from './contexts/AuthContex.jsx'
import VideoComponent from './pages/videocomp.jsx'
import { useNavigate } from 'react-router-dom'
import History from './pages/history.jsx'

function App() {
  return (
    <>
   <Router>
    <Authprovider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<Authentication/>} />
        <Route path="/home" element={<Home/>} />
          <Route path="/meeting/:url" element={<VideoComponent/>} />
          <Route path='/history' element={<History/>}/>

      </Routes>
      </Authprovider>
      
    </Router>

  </>
  );
}

export default App;