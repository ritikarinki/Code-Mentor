import React from 'react'
import { Link } from "react-router-dom";

const Last = () => {
  return (
    <div className='w-2/3 mt-12 h-[300px] relative bottom-5 left-8 p-4 rounded-3xl'>
      <h1 className='font-bold text-2xl'>Recommended for you</h1>


      <div className='flex space-x-4 mt-4 '>


        <div className='w-1/3 h-[220px] bg-white hover:scale-105 transition-all rounded-2xl shadow-2xl p-4'>
          <div className='w-15 h-15 flex items-center justify-center mb-1'>
            <img className='w-15 h-15 object-cover' src="https://static.vecteezy.com/system/resources/previews/027/127/587/original/javascript-logo-javascript-icon-transparent-free-png.png" alt="JavaScript" />
          </div>
        <h2 className='text-lg font-bold mb-2'>JavaScript Basics for Beginners</h2>
            <div className='flex flex-row justify-between'>
              <div className='flex flex-row'>
             <p className='font-bold text-lg'>4.8</p>
             <div className='w-6 h-6 object-cover'><img src= "https://img.freepik.com/free-psd/bright-yellow-star-icon-transparent-background_84443-25457.jpg"></img></div>
             </div>
            <p className='text-shadow-gray-300'>12.4k</p>
            </div>
            <Link to = "/courses">
          <button className='mt-2 text-sm p-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded'>Beginner</button>
              </Link>
        </div>
    
      

        <div className='w-1/3 h-[220px] bg-white hover:scale-105 transition-all rounded-2xl shadow-2xl p-4'>
        <div className='w-15 h-15 flex items-center justify-center mb-4 '>
          <img className='w-15 h-15 object-cover' src="https://thfvnext.bing.com/th/id/OIP.uFOBJcuykRSmIGLYKyyGHgHaFP?o=7&cb=thfvnextfalcon2rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"></img>
          </div>
          <h2 className='text-lg font-bold mb-2'>React JS Crash Course</h2>
          <div className='flex flex-row justify-between'>
          <div className='flex flex-row'>
             <p className='font-bold text-lg'>4.8</p>
             <div className='w-6 h-6 object-cover'><img src= "https://img.freepik.com/free-psd/bright-yellow-star-icon-transparent-background_84443-25457.jpg"></img></div>
             </div>
          <p className='text-shadow-gray-300'>12.4k</p>
          </div>
          <Link to = "/courses">
          <button className='mt-4 text-sm p-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded'>Advanced</button>
          </Link>
        </div>


        <div className='w-1/3 h-[220px] bg-white hover:scale-105 transition-all rounded-2xl shadow-2xl p-4'>
         <div className='w-15 h-10 flex items-center justify-center mb-4'>
          <img className='w-10 h-10 object-cover' src="https://www.liblogo.com/img-logo/no6273n057-node-js-logo-nodejs-transparent-logo-google-search.png" alt="Node.js" />
          </div>

          <h2 className='text-lg font-bold mb-2'>Node.js and Express.js Essentials</h2>
          <div className='flex flex-row justify-between'>
          <div className='flex flex-row'>
             <p className='font-bold text-lg'>4.8</p>
             <div className='w-6 h-6 object-cover'><img src= "https://img.freepik.com/free-psd/bright-yellow-star-icon-transparent-background_84443-25457.jpg"></img></div>
             </div>
          <p className='text-shadow-gray-300'>12.4k</p>
          </div>
           <Link to = "/courses">
          <button className='mt-4 text-sm p-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded'>Intermediate</button>
           </Link>
        </div>
      </div>
      </div>
  
    
    
  )
}

export default Last