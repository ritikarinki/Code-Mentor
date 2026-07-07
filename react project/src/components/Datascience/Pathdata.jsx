import React from 'react'
import {MoveRight } from "lucide-react";
import Progressdata from './Progressdata';
import image from "../../assets/ai3.png";

const Pathdata = ({ progressPercentage, completedTopics }) => {
return (
<div className='relative flex gap-8 top-10 left-8'>

<div className='h-[320px] flex relative p-6 bg-white w-3xl rounded-2xl shadow-md'>

<div className='h-[257px] w-1/2  flex flex-col gap-6'>
   <h1 className='font-bold size-5 whitespace-nowrap'>Your Learning Path</h1>
   <h1 className='text-[#0F766E] font-bold text-3xl'>Data Science</h1>
   <p className='text-gray-500 font-medium'>Master Python, data analysis, visualization, and machine learning to uncover insights from data and build intelligent, data-driven solutions.</p>
   <button className='bg-[#0F766E] hover:bg-[#115E59] p-3  rounded-md text-white w-[200px] h-[48px]'>Continue Learning </button>
</div>
<div className='w-xl'>
  <img className='w-full h-full object-cover' src = {image}></img>
</div>
</div>
<Progressdata progressPercentage={progressPercentage} completedTopics={completedTopics} />
</div>

 )
}

export default Pathdata;