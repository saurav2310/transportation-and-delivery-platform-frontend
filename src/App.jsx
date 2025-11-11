import React from 'react'
import {Routes,Route} from 'react-router-dom';
import Start from './pages/Start.jsx';
import Home from './pages/user/UserHome.jsx';
import UserSignup from './pages/user/UserSignup.jsx';
import UserLogin from './pages/user/UserLogin.jsx';
import CaptainSignup from './pages/Captain/CaptainSignup.jsx';
import CaptainLogin from './pages/Captain/CaptainLogin.jsx';
import UserProtectedWrapper from './pages/UserProtectedWrapper.jsx';
import CaptainProtectedWrapper from './pages/CaptainProtectedWrapper.jsx';
import UserLogout from './pages/user/UserLogout.jsx';
import CaptainHome from './pages/captain/CaptainHome.jsx';
import CaptainLogout from './pages/captain/CaptainLogout.jsx';

const App = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<Start/>}/>
        <Route path='/user/home' element={
          <UserProtectedWrapper>
            <Home/>
          </UserProtectedWrapper>
          }
        />
        <Route path='/user/logout' element={
            <UserProtectedWrapper>
              <UserLogout/>
            </UserProtectedWrapper>
          }
        />
        <Route path='/user/signup' element={<UserSignup/>}/>
        <Route path='/user/login' element={<UserLogin/>}/>
        <Route path='/captain/signup' element={<CaptainSignup/>}/>
        <Route path='/captain/login' element={<CaptainLogin/>}/>
        <Route path='/captain/home' element={
          <CaptainProtectedWrapper>
          <CaptainHome/>
          </CaptainProtectedWrapper>
          }/>
        <Route path='/captain/logout' element={
            <CaptainProtectedWrapper>
              <CaptainLogout/>
            </CaptainProtectedWrapper>
          }
        />
      </Routes>
    </div>
  )
}

export default App