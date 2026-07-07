import React from 'react'
import { Link } from "react-router-dom";

const Bottom = () => {
  return (
    <div className=' relative top-0 h-50 right-10 max-w-5xl mx-auto mt-15 rounded-2xl p-6 overflow-hidden flex-col py-(-10) '>

      <h2 className='text-2xl  font-bold text-black mb-5'>
        Choose Your Path
      </h2>

      <div className='flex justify-evenly items-center  gap-4'>

        {/* Web Development */}
        <Link 
        to = "/webdev">
        <div className='w-[220px] h-[120px] bg-white rounded-2xl shadow-2xl flex items-center gap-4 px-4 hover:scale-105 transition-all cursor-pointer'>
          <div className='w-[60px] h-[60px] rounded-full flex items-center justify-center'>
            <img
              className='w-8 h-8'
              src="https://toppng.com/uploads/preview/web-png-jpg-transparent-stock-website-icon-blue-11563644926reanjnmk6x.png"
              alt="Web Development"
            />
          </div>
          

          <div>
            <h1 className='font-semibold text-gray-900'>
              Web Development
            </h1>
            <p className='text-sm text-gray-600'>
              HTML, CSS, JS, React and more
            </p>
          </div>
        </div>
        </Link>

        {/* App Development */}
        <Link to ="/appdev">
        <div className='w-[220px] h-[120px] bg-white rounded-2xl shadow-2xl flex items-center gap-4 px-4 hover:scale-105 transition-all cursor-pointer'>
          <div className='w-[60px] h-[60px] rounded-full flex items-center justify-center'>
            <img
              className='w-8 h-8'
              src="https://static.vecteezy.com/system/resources/previews/014/441/091/original/mobile-phone-icon-design-in-blue-circle-png.png"
              alt="App Development"
            />
          </div>
          

          <div>
            <h1 className='font-semibold text-gray-900'>
              App Development
            </h1>
            <p className='text-sm text-gray-600'>
              Flutter, React Native, Firebase
            </p>
          </div>
        </div>
        </Link>

        {/* Data Science */}
        <Link to ="/datascience">
        <div className='w-[220px] h-[120px] bg-white rounded-2xl shadow-2xl flex items-center gap-4 px-4 hover:scale-105 transition-all cursor-pointer'>
          <div className='w-[60px] h-[60px] rounded-full flex items-center justify-center'>
            <img
              className='w-8 h-8'
              src="https://tse3.mm.bing.net/th/id/OIP.S-qznD1SUTU7SSJJ1cJVGQHaHa?cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Data Science"
            />
          </div>

          <div>
            <h1 className='font-semibold text-gray-900'>
              Data Science
            </h1>
            <p className='text-sm text-gray-600'>
              Python, SQL, AI, ML and more
            </p>
          </div>
        </div>
        </Link>

        {/* DSA */}
        <Link to ="/dsa">
        <div className='w-[230px] h-[120px] bg-white rounded-2xl shadow-2xl flex items-center gap-4 px-4 hover:scale-105 transition-all cursor-pointer'>
          <div className='w-[60px] h-[60px] rounded-full flex items-center justify-center'>
            <img
              className='w-8 h-8'
              src="https://w7.pngwing.com/pngs/92/275/png-transparent-computer-icons-computer-programming-web-development-content-management-system-coding-miscellaneous-angle-text.png"
              alt="DSA"
            />
          </div>

          <div>
            <h1 className='font-semibold text-gray-900'>
              DSA in Java
            </h1>
            <p className='text-sm text-gray-600'>
              Data Structures & Algorithms
            </p>
          </div>
        </div>
        </Link>
      </div>

    </div>
  )
}

export default Bottom
