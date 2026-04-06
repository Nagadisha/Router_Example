import React from 'react'
import {Routes, Route} from "react-router-dom"
import Home from './Pages/Home'
import Signup from './Pages/SignUp'
import Login from './Pages/Login'
import Error from './pages/Error'
const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='*' element={<Error/>}/>
      </Routes>
    </>
  )
}

export default App