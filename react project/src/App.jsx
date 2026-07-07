import React from 'react'
import Sidebar from './components/section 1/Sidebar'
import Section2 from './components/section 2/Section2'
import { Route, Routes } from 'react-router-dom';
import Sign from './pages/Sign';
import Login from './pages/Login';
import Profile from "./pages/Profile";
import Web from "./pages/Web";
import Course from './pages/Course';
import Practice from './pages/Practice';
import Android from "./pages/Android";
import Ai from './pages/Ai';
import Dsa from './pages/Dsa';


 
const App = () => {
  return (
    <div>
      <Sidebar />
       <Routes>
            <Route path='/' element={<Section2 />} />
            <Route path='/sign' element={<Sign />} />
            <Route path="/login" element={<Login />} /> 
              <Route path="/profile" element={<Profile />} />
              <Route path="/sign" element={<Sign/>} />
              <Route path="/webdev" element={<Web/>} />
              <Route path="/courses" element={<Course/>} />
              <Route path="/practice" element={<Practice/>} />
              <Route path="/appdev" element={<Android/>} />
              <Route path="/datascience" element={<Ai/>} />
              <Route path="/dsa" element={<Dsa/>} />
               
          </Routes>
    </div>
    
  )
}

export default App
