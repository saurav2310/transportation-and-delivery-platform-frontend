import React from 'react'
import {Routes,Route} from 'react-router-dom';
import Home from './pages/Home.jsx';
import UserSignup from './pages/user/UserSignup.jsx';
import UserLogin from './pages/user/UserLogin.jsx';
import CaptainSignup from './pages/Captain/CaptainSignup.jsx';
import CaptainLogin from './pages/Captain/CaptainLogin.jsx';
const App = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/user/signup' element={<UserSignup/>}/>
        <Route path='/user/login' element={<UserLogin/>}/>
        <Route path='/captain/signup' element={<CaptainSignup/>}/>
        <Route path='/captain/login' element={<CaptainLogin/>}/>
      </Routes>
    </div>
  )
}

export default App