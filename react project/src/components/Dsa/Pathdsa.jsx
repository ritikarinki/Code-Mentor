import React from 'react'
import {MoveRight } from "lucide-react";
import Progressdsa from './Progressdsa';
import image from "../../assets/java77.png";

const Pathdsa = ({ progressPercentage, completedTopics }) => {
return (
<div className='relative flex gap-8 top-10 left-8'>

<div className='h-[320px] flex relative p-6 bg-white w-3xl rounded-2xl shadow-md'>

<div className='h-[257px] w-1/2  flex flex-col gap-4'>
   <h1 className='font-bold size-5 whitespace-nowrap'>Your Learning Path</h1>
   <h1 className='text-[#6D28D9] font-bold text-3xl'>DSA in Java</h1>
   <p className='text-gray-500 font-medium'>Strengthen your problem-solving skills by learning Java, data structures, and algorithms. Build a solid foundation for coding interviews and competitive programming.</p>
   <button className='bg-[#7C3AED] hover:bg-[#6D28D9] p-3  rounded-md text-white w-[200px] h-[48px]'>Continue Learning </button>
</div>
<div className='w-xl'>
  <img className='w-full h-full object-cover' src = {image}></img>
</div>
</div>
<Progressdsa progressPercentage={progressPercentage} 
 completedTopics={completedTopics}
/>
</div>
  

  )
}

export default Pathdsa
