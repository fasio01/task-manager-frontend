import axios from 'axios'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setClear } from './redux/authSlice'
import { useNavigate } from 'react-router-dom'

const Nav = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const logout = async() => {
        try {
            await axios.get('/api/user/logout')
           dispatch(setClear(null))
           localStorage.clear();
navigate("/login",{ replace: true })
        } catch (error) {
            
        }
    }
    const user = useSelector((state) => state.auth.user)
  return (
    <div className='h-12  w-full flex gap-3 items-center justify-end px-6'>
        <p className='capitalize'>{user?.name}</p>
        <button className='bg-red-600 text-white px-3 py-1 rounded' onClick={logout}>logout</button>
    </div>
  )
}

export default Nav