import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setUser } from './redux/authSlice'
import API from './Api'
const Login = () => {
        const [form,setform] = useState({
        email:'',
        password:''
    })

const navigate = useNavigate()
    const[loading,setloading] = useState(false)
    const handlechange = (e) => {
        setform({...form,[e.target.name]:e.target.value})
    }
   const dispatch = useDispatch()
   const login = async(e) => {
    if(!(form.email && form.password)) return;
     e.preventDefault();
    try {
        setloading(true)
     const res = await API.post('/api/user/login',form)
        dispatch(setUser(res.data.user))
        setform({email:'',password:''})
      navigate("/task", { replace: true })
    } catch (error) {
        console.log(error)
    }finally{
        setloading(false)
    }
  }
  return (
     <div className='max-w-md mx-auto mt-20 w-full h-[400px] border rounded-lg px-6 '>
        <form action=""  className='flex flex-col  px-3 gap-7'>
                   <h1 className='text-3xl text-center py-6 font-bold capitalize'>login</h1>
<input type="text" value={form.email} name='email' onChange={handlechange}  className='border py-3 indent-4 rounded-md' placeholder='Email'   />
    <input type="text" value={form.password} name='password' onChange={handlechange}   className='border py-3 indent-4 rounded-md'  placeholder='Password'  />
<button onClick={login} className='bg-green-500 py-3 text-white rounded-md capitalize font-bold'>{loading ? "loading...":"Login"}</button>
<div className='flex'>
    <p>Don't have an acount?</p>
<Link to="/"><span className='text-green-500 hover:underline'>Sign up</span></Link>
</div>
        </form>
    </div>
  )
}

export default Login