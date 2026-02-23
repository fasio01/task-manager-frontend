import './App.css'
import {Routes,Route} from 'react-router-dom'
import Login from './Login'
import Task from './Task'
import Protectedroute from './Protectedroute'
import PublicRoute from './PublicRoute'
import Signup from './Signup'
function App() {



  return (
    <>
    <Routes>
      <Route  path='/' element={
        <PublicRoute>
  <Signup/>
        </PublicRoute>
        } />
      <Route  path='/login' element={
        <PublicRoute>
                <Login/>
        </PublicRoute>
        } />
      <Route path='/task' element={
        <Protectedroute>
 <Task/> 
        </Protectedroute>
    } />
    </Routes>


    </>
  )
}

export default App
