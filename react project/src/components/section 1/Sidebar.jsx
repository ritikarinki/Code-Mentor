import React from 'react'
import {House } from "lucide-react";
import {LogIn } from "lucide-react";

import{BookA } from "lucide-react";
import{NotebookPen} from "lucide-react";
import{CircleUser} from "lucide-react";
import{CalendarDays} from "lucide-react";
import{FolderBookmark} from "lucide-react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";


const Sidebar = () => {
  return (
  
    <div className='w-60 h-screen bg-gray-100 rounded-2xl top-5 left-3 fixed p-3' >

      <div className='h-25 w-55 flex flex-row rounded-xl gap-1 p-3'>
        <div className='h-20 w-20 rounded-3xl'>
          <img className='object-cover' src="https://cdn-icons-png.flaticon.com/256/318/318966.png"></img>
        </div>
        <div>
        <h1 className='font-bold text-2xl'>Code</h1>
        <h1 className='font-bold text-blue-600 text-2xl'>Mentor</h1>
        <p className=' text-xm'>Code,Learn,Grow</p>
        </div>
      </div>
    <div className = 'w-50 h-screen bg-gray-900 text-white pr-2 flex flex-col items-center left-7 top-35 bottom-10 fixed rounded-3xl'>


      <div className='mt-10 flex flex-col items-center space-y-4'>
      
      <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'><House /></div>
        <Link
        to="/">
        Home
        </Link>
        </div>

      
        <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'>
          <LogIn />
        </div>
        <Link
         to="/sign"
        >
          Sign In
        </Link>
        </div>
      
        
      
       
       <Link to = "/courses">
      <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'><BookA /></div>
        Courses</div>
        </Link>

       <Link to = "/practice">
       <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'><NotebookPen /></div>
        Practice</div>
        </Link>

       <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'>
        <CircleUser />
        </div>
        <Link to = "/profile">
        Profile
        </Link>
    
        </div>

        <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'><CalendarDays /></div>
        Roadmap</div>

        <div className='w-40 text-center relative left-2 flex flex-row justify-items-center hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-2xl'>
        <div className='h-8 w-10'><FolderBookmark /></div>
        Projects</div>
 

       </div>
    </div>
    </div>
    
  
  )
}

export default Sidebar
