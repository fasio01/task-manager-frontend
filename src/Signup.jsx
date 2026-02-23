import React from 'react'
import { useState } from 'react'
import { Link, replace, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUser } from './redux/authSlice'
import API from './Api'

const Signup = () => {
        const [form,setform] = useState({
        name:'',
        email:'',
        password:''
    })
const dispatch = useDispatch()
    const[loading,setloading] = useState(false)
    const handlechange = (e) => {
        setform({...form,[e.target.name]:e.target.value})
    }
   const navigate = useNavigate()
   const reg = async(e) => {
     e.preventDefault();
    try {
        if(!(form.name && form.email && form.password )) return;
        setloading(true)
    const res =  await API.post('/api/user/register',form)
dispatch(setUser(res.data.user))
        setform({name:'',email:'',password:''})
      navigate("/login", { replace: true })
    } catch (error) {
        console.log(error)
    }finally{
        setloading(false)
    }
  }
  return (

    <div className='max-w-md mx-auto mt-20 w-full h-[460px] border rounded-lg px-6 '>
        <form action=""  className='flex flex-col  px-3 gap-7'>
                   <h1 className='text-3xl text-center py-6 font-bold capitalize'>sign up</h1>
<input type="text" value={form.name} name='name' onChange={handlechange} className='border py-3 indent-4 rounded-md' placeholder='Name' />
<input type="text" value={form.email} name='email' onChange={handlechange}  className='border py-3 indent-4 rounded-md' placeholder='Email'   />
    <input type="text" value={form.password} name='password' onChange={handlechange}   className='border py-3 indent-4 rounded-md'  placeholder='Password'  />
<button onClick={reg} className='bg-green-500 py-3 text-white rounded-md capitalize font-bold'>{loading ? "loading...":"sign up"}</button>
<div className='flex'>
    <p>Already have an acount?</p>
<Link to="/login"><span className='text-green-500 hover:underline'>Login</span></Link>
</div>
        </form>
    </div>
  )
}

export default Signup