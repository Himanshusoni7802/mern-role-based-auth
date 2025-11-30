


import React from 'react'

import { useState } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const {SeverUrl,auth,setAuth} = useContext(AuthContext);

    //console.log(SeverUrl)

    const navigate = useNavigate();

    
    const [form,setForm] = useState({
          email:"",
          password:""
    })
  

    const [error,setError] = useState(null);


    const handleLogin = async(e)=>{
          e.preventDefault();

          try {

            const res = await axios.post(`${SeverUrl}/api/auth/login`,form,{withCredentials:true});
           
            setAuth({accessToken:res.data.accessToken, role:res.data?.user?.role})
            //console.log(res);
            
            navigate("/")
            
            
          } catch (error) {
              
            setError("Login failded . Please check your credentials.")
            console.log(error)
          }
    }

  return (
    <div>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
              
              <input type="email" placeholder='Email' value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required></input>

                     <input type="password" placeholder='Password' value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required></input>
                <button type='submit'>Login</button>
          </form>
    </div>
  )
}

export default Login