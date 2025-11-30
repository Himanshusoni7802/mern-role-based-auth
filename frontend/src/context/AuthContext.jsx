


import axios from "axios";
import { useEffect } from "react";
import { createContext } from "react";
import { useState } from "react";

export const AuthContext = createContext();


const AuthContextProvider = ({children})=>{
     
      const [auth,setAuth] = useState(null);

      const SeverUrl = "http://localhost:4000"

      const [loading,setLoading] = useState(true);

      useEffect(()=>{
           
          const checkAuth = async()=>{
              
            try {

                const res = await axios.get(`${SeverUrl}/api/auth/refresh`,{withCredentials:true})
                console.log(res);

                setAuth({accessToken : res.data.accessToken, role:res.data.role})
                
            } catch (error) {
                 setAuth(null);

                 console.log(error);

            }
            finally{
                  setLoading(false);

            }
          }

          checkAuth()

      },[])


    return(
          <AuthContext.Provider value={{auth,setAuth,loading,SeverUrl}}>
            {children}
          </AuthContext.Provider>
    )
}

export default AuthContextProvider  ;
