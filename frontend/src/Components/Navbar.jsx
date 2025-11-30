

import React from 'react'
import { useContext } from 'react'

import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';

import axios from 'axios';

const Navbar = () => {
    const {auth,SeverUrl,setAuth}  = useContext(AuthContext);
   //console.log(SeverUrl);

   const navigate = useNavigate();


   const handleLogout = async()=>{
        
        try {

            await axios.post(`${SeverUrl}/api/auth/logout`,{},{withCredentials:true})
            
            setAuth(null);

            navigate("/login");


        } catch (error) {
            console.log(error)  
        }
   }

  return (
    <nav>
        <Link to="/" > Home</Link>

        <div>
            {
                auth?.accessToken ? <>
                  <button onClick={handleLogout}>Logout</button>
                </> : <>
                     <Link to="/login" >Login</Link>

                     <Link to="/register">Register</Link>
                  </>
            }
        </div>
    </nav>
  )
}

export default Navbar