




import React from 'react'

import { useState } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const {SeverUrl} = useContext(AuthContext);

    const navigate = useNavigate();



    console.log(SeverUrl)
    
    const [form,setForm] = useState({
         name:"",
          email:"",
          password:"",
          role:""
    })
  

    const [error,setError] = useState(null);


    const handleSubmit = async(e)=>{
          e.preventDefault();

          try {

            const res = await axios.post(`${SeverUrl}/api/auth/register`,form,{withCredentials:true});
           
          
            console.log(res);

            navigate("/login");

            
          } catch (error) {
              
            setError("Login failded . Please check your credentials.")
            console.log(error)
          }
    }

  return (
    <div>
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
                

                <input type="text" placeholder='Name' value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required></input>

              <input type="email" placeholder='Email' value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required></input>

                     <input type="password" placeholder='Password' value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required></input>

                     <input type="text" placeholder='Role' value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})} required></input>

                <button type='submit'>Signup</button>
          </form>
    </div>
  )
}

export default Register