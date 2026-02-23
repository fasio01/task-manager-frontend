import React from 'react'
import {useSelector} from 'react-redux'
import { Navigate } from 'react-router-dom'
const Protectedroute = ({children}) => {
    
    const user = useSelector((state) => state.auth.user)

 return user ? children : <Navigate to="/login" />

 

}

export default Protectedroute