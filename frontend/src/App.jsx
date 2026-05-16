import { useState } from 'react'
import {BrowserRouter ,Route , Routes} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './App.css'
import Signup from './component/Signup';
import Login from './component/Login';
import Navbar from './component/Navbar';

function App() {

  return (
  <>
  {/* <Signup/> */}
  {/* <Login/> */}
  {/* <Navbar/> */}
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/navbar' element={<Navbar/>}/>
    </Routes>
  </BrowserRouter>
  </>
  )
}

export default App
