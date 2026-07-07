import React from 'react'
import {MoveRight } from "lucide-react";
import Progressapp from './Progressapp';
import image from "../../assets/app.jpg";

const Pathapp = ({ progressPercentage , completedTopics}) => {
return (
<div className='relative flex gap-8 top-10 left-8'>

<div className='h-[320px] flex relative p-6 bg-white w-3xl rounded-2xl shadow-md'>

<div className='h-[257px] w-1/2  flex flex-col gap-6'>
   <h1 className='font-bold size-5 whitespace-nowrap'>Your Learning Path</h1>
   <h1 className='text-[#F79B8A] font-bold text-3xl'>App Development</h1>
   <p className='text-gray-500 font-medium'>Learn to build beautiful, fast, and responsive mobile applications using Flutter and Dart. Create cross-platform apps with modern UI and real-world functionality.</p>
   <button className='bg-[#F79B8A] hover:bg-[#F38B78] p-3  rounded-md text-white w-[200px] h-[48px]'>Continue Learning </button>
</div>
<div className=''>
  <img className='h-70' src = {image}></img>
</div>
</div>
<Progressapp progressPercentage={progressPercentage}
completedTopics={completedTopics} /> 
</div>
  

  )
}

export default Pathapp
