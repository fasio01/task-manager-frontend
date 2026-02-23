import React, { useEffect, useState } from 'react'
import {useSearchParams} from 'react-router-dom'
import Api from './Api'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {BeatLoader} from 'react-spinners'
import Nav from './Nav'
const Task = () => {
  const[edit,setedit] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || ""
  const[input,setinput] = useState({
    title:"",
    desc:"",
    status:"pending"
  })
  const[AIloader,setAIloader] = useState(false)
  const[editclose,seteditclose] = useState(false)
  const[inputsearch,setinputsearch] = useState(query)
   const[editform,seteditform] = useState({
    title:"",
    desc:"",
    status:"pending"
  })
  const handleSearch = () => {
  // Ye line URL ko change karke aisa bana degi: /task?q=inputwala-text
  setSearchParams(
    inputsearch ? {q:inputsearch} : {}
  );
};
const aiGenerateDesc = async () => {
  try {
    setAIloader(true)
    const res = await Api.post(
      "/api/task/ai/generate-desc",
      { title: input.title }
    )

    setinput({...input, desc: res.data.desc})
  } catch (error) {
    console.log(error)
  }finally{
      setAIloader(false)
  }
}

  //update function
  const updatetask = async(e) => {
    try {
        e.preventDefault()
        setloading(true)
      await Api.put(`/api/task/${edit}`,editform)
      gettask()
      setedit(null)
      seteditform({title:"",desc:"",status:"pending"})
      seteditclose(false)
    } catch (error) {
      
    }finally{
      setloading(false)
    }
  }
  const handledit = (task) => {
seteditform({
  title:task.title,
  desc:task.desc,
  status:task.status
})
setedit(task._id)
  }

  const editchange = (e) => {
    seteditform({...editform,[e.target.name]:e.target.value})
  }
  const[open,setopen] = useState(false)
  const[task,settask] = useState([])
    const[loading,setloading] = useState(false)

  //get function
  const gettask = async() => {
    try {
    //     let url = "http://localhost:5000/api/task"

    // if(query){
    //   url += `?search=${query}`
    // }

    const res = await Api.get(`/api/task?search=${query}`)
      console.log(res.data)
      settask(res.data)
    } catch (error) {
      
    }
  }
  useEffect(() => {
    gettask()
    setinputsearch(query);
  },[query])
  const addtask = async(e) => {
    try {
      setloading(true)
      e.preventDefault()
      await Api.post('/api/task',input)
      gettask()
      setopen(false)
            setinput({title:"",desc:""})
    } catch (error) {
          console.error("Add task error:", error);
    }finally{
      setloading(false)
    }
  }
  const handlechange = (e) => {
    setinput({...input,[e.target.name]:e.target.value})
  }
  //delete function
  const handledelete = async(id) => {
    try {
      await Api.delete(`/api/task/${id}`)
      gettask()
    } catch (error) {
      
    }
  }
  return (
    <div className='min-h-screen w-full'>
      <Nav/>
      <br />
      <div className='px-6'>
        <div className='flex gap-3 justify-between'>
                    <Dialog open={open} onOpenChange={setopen} modal={false}>
      
        <DialogTrigger asChild>
          <Button    variant="none" className="bg-blue-600 text-white">Add Tasks</Button>
        </DialogTrigger>
        <DialogContent     onInteractOutside={(e) => e.preventDefault()} className="sm:max-w-sm">
          <DialogHeader>
          </DialogHeader>
          <FieldGroup className="py-4">
         <input type="text" value={input.title} onChange={handlechange}  name='title' placeholder='Title' className='border indent-3 py-2 rounded border-gray-300' />
            <input type="text" value={input.desc} onChange={handlechange} name='desc' placeholder='Desc' className='border indent-3 py-2 rounded border-gray-300' />
                     <button
 type="button"
 onClick={aiGenerateDesc}
 className="bg-black text-white px-3 py-1 rounded"
>
 {AIloader ?<BeatLoader
  color="#fdfdfd"
  size={13}
/>:"Generate Description"}
</button>
          <Select onValueChange={(value) => {
            setinput({...input,status:value})
          }} value={input.status} name="status" >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
             <SelectLabel>Status</SelectLabel>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
            </DialogClose>
            <Button variant="none" type="button" className="w-full bg-blue-600 text-white"  onClick={addtask}>{loading ? "loading...":"Save changes"}</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
    <input type="text" value={inputsearch} onKeyDown={(e) =>{
            if(e.key == "Enter"){
handleSearch()
      }
    }} onChange={(e) => setinputsearch(e.target.value)} className='border rounded-full w-full indent-3 px-2' placeholder='Search...' />
    {/* <button onClick={(e) =>{
         
setsearch(inputsearch)
      
    }}>search</button> */}
        </div>
    <br />
<table className="min-w-full   border-collapse border border-gray-200 shadow-md overflow-hidden rounded-lg px-6">
  <thead className="bg-gray-100">
    <tr>
      <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Title</th>
      <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Description</th>
      <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
    </tr>
  </thead>
  <tbody className="bg-white divide-y divide-gray-200">
    {task.length === 0 ? <tr>
      {/* colspan="4" ka matlab hai ye cell 4 columns ki jagah lega */}
      <td colSpan="4" className="py-10 text-center">
        <div className="flex flex-col items-center justify-center">
          <p className="text-gray-500 font-medium text-lg capitalize">No data found</p>
          <p className="text-gray-400 text-sm">Try searching for something else</p>
        </div>
      </td>
    </tr>:   task.map((t) => (
      <tr key={t._id} className="hover:bg-gray-50 transition-colors duration-200">
        <td className="py-4 px-6 text-gray-800">{t.title}</td>
        <td className="py-4 px-6 text-gray-600">{t.desc}</td>
        <td className={`py-4 px-6 font-semibold`}>
         <button type="button" className={`${t.status === "pending" ? "bg-red-600 text-white" : "bg-green-600 text-white"} px-3 py-[2px] rounded-full`}>{t.status}</button>
        </td>
           <td className="py-4 px-6 text-gray-600">
            <div className='flex gap-3'>
                                      <Dialog modal={false} open={editclose} onOpenChange={seteditclose}   >
        <DialogTrigger asChild>
       <button className='px-3 py-1 bg-blue-600 text-white rounded' onClick={() => handledit(t)}>Edit</button>
        </DialogTrigger>
        <DialogContent  onInteractOutside={(e) => e.preventDefault()} className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="title" onChange={editchange} value={editform.title} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Description</Label>
              <Input id="username-1" value={editform.desc} onChange={editchange} name="desc" />
            </Field>
                 <Select  name="status" value={editform.status} onValueChange={(value) => {
            seteditform({...editform,status:value})
          }} >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
             <SelectLabel>Status</SelectLabel>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
          </FieldGroup>
          <DialogFooter>
            <Button onClick={updatetask} type="button" className="w-full bg-blue-600 text-white">{loading ? "loading...":"Edit"}</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
                     <button type="button" onClick={() => {
                      handledelete(t._id)
                     
                      }} className='bg-red-600 text-white rounded px-3 py-1'>Delete</button>
            </div>
           </td>
      </tr>
    ))}
  </tbody>
</table>
      </div>
    </div>
  )
}

export default Task