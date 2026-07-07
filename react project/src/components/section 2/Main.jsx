import React from 'react'
import image from "../../assets/image.png";
import {MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const Main = () => {
  return (
    <div className='relative left-0 top-15 mx-auto mt-8 max-w-6xl h-[320px] bg-blue-100 shadow-2xl flex items-center justify-between px-12 rounded-2xl'>
        <div className='w-120 h-65 p-6'>
      <h1 className= 'font-bold text-4xl'>Your Coding Journey</h1>
      <h3 className='font-bold text-3xl'>Starts Here</h3>
    <br></br>
      <p className='text-lg'>Learn with best resources,get guidance from mentors and build real-world projects</p>
      <div className='mt-6 flex flex row p-2'>

      <button className='bg-blue-500 flex flex-row text-white py-2 px-4  rounded-md hover:bg-blue-600'>
        <Link
        to="/sign">
      Start Learning
      </Link> 
      <div className='h-8 w-8 p-0.5'><MoveRight /></div>
      </button>


<Link
        to="/courses">
      <button className='bg-gray-500 text-white py-3 px-4 rounded-md hover:bg-gray-600 ml-4'>Explore Courses</button>
      </Link>
      </div>
      </div>
      <div > <img className='h-64 object-cover rounded-xl ' src={image} alt="Image" /> </div>
    </div>
  )
}

export default Main
