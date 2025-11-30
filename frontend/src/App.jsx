

import React from 'react'
import Navbar from './Components/Navbar'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import PrivateRoute from './Components/PrivateRoute'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'

const App = () => {
  return (
   <>
     <Navbar />
      
      <Routes>
          <Route path="/login" element={<Login/>} />
          
          <Route path="/register" element={<Register/>}  />

          <Route path="/" element={
              <PrivateRoute>
                 {
                   (auth) => auth.role === "admin" ? <AdminDashboard/> : <UserDashboard/>
                 }
              </PrivateRoute>
          }
           />

      </Routes>
     
     </>
  )
}

export default App