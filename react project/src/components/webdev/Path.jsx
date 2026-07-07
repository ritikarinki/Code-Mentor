import React from 'react'
import {MoveRight } from "lucide-react";
import Progress from './Progress';
import image from "../../assets/web.png";

const Path = ({ progressPercentage , completedTopics}) => {
return (
<div className='relative flex gap-8 top-10 left-8'>

<div className='h-[320px] flex relative p-6 bg-white w-3xl rounded-2xl shadow-md'>

<div className='h-[257px] w-1/2  flex flex-col gap-6'>
   <h1 className='font-bold size-5 whitespace-nowrap'>Your Learning Path</h1>
   <h1 className='text-blue-600 font-bold text-3xl'>Web Development</h1>
   <p className='text-gray-500 font-medium'>Master The Skills to build beautiful and functional websites and Web Applications</p>
   <button className='bg-blue-500 hover:bg-blue-600 p-3  rounded-md text-white w-[200px] h-[48px]'>Continue Learning </button>
</div>
<div className=''>
  <img className='' src = {image}></img>
</div>
</div>
<Progress progressPercentage={progressPercentage} completedTopics={completedTopics} />
</div>
  

  )
}

export default Path
