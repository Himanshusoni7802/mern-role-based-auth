

import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({children,allowedRoles}) => {

    const {auth,loading} = useContext(AuthContext) ;

    if(loading){
          return <div>Loading....</div>
    }

    if(!auth || !auth.accessToken){
          
        return <Navigate to="/login"/>
    }
    
    if(allowedRoles && !allowedRoles.include(auth.role)){
          
        return (<Navigate to="/login" />)
    }

  return typeof children === "function" ? children(auth) : children ;

}

export default PrivateRoute