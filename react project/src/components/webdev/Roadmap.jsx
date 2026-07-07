import React from 'react'
import image from "../../assets/html tutorial.jpeg";
import image2 from "../../assets/css.jpeg";
import image3 from "../../assets/js.jpeg";
import image4 from "../../assets/js2.jpeg";
import image5 from "../../assets/react.jpeg";
import image6 from "../../assets/nodejs.jpeg";
import image7 from "../../assets/mo.png";

import { useState } from 'react';


const Roadmap = ({
completedTopics,
setCompletedTopics,
updateProgress
}) => {

const topics = [
"HTML Basics",
"CSS Fundamentals",
"JavaScript Basics",
"React.js",
"Node.js",
"MongoDB",
"Deployment"
];

const markComplete = async (topic) => {

  if (completedTopics.includes(topic)) {
    return;
  }

  await updateProgress(topic);
};

const openCourse = (link) => {
  window.open(link, "_blank");
}



// rest of your roadmap code


  
  return (
    <div className='  h-[500px] rounded-2xl m-4 relative top-[70px] flex '>

        <div className='w-1/2 bg-white rounded-2xl shadow-md p-3 m-3 h-[420px] flex flex-col gap-3'>
     <h1 className='font-bold text-2xl'>Web Development Roadmap</h1>
     <div className='h-[350px]  bg-slate-100  overflow-y-scroll p-4 w-[430px] flex flex-col gap-5 font-semibold'>
     
   {topics.map((topic) => (
  <div
    key={topic}
    className="flex items-center justify-between  bg-white p-2 rounded"
  >
    <div className="flex items-center gap-3">
      {completedTopics.includes(topic) ? (
        <span className="text-green-500 text-xl">✅</span>
      ) : (
        <span className="text-red-500 text-xl">⭕</span>
      )}

      <p>{topic}</p>
    </div>

    <button
      onClick={() => markComplete(topic)}
      className={`px-3 py-1 rounded text-sm text-[#2563EB] ${
        completedTopics.includes(topic)
          ? "bg-green-500 text-white"
          : "bg-[#DBEAFE] border-[#BFDBFE]"
      }`}
    >
      {completedTopics.includes(topic)
        ? "Completed"
        : "Locked"}
    </button>
  </div>
))}
</div>
</div>

     <div className='h-[430px] w-1/2 p-3 m-3 bg-[#EFF6FF] shadow-2xl rounded-2xl flex flex-col gap-4'>
      <h1 className='font-bold text-2xl'>Recommended Videos</h1>

        <div className='h-[380px] w-[480px] p-3 flex flex-col overflow-y-scroll gap-5 font-semibold'>

         <div
           onClick={() => openCourse("https://www.youtube.com/watch?v=HcOc7P5BMi4&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i")}
          className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>HTML Basics</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] rounded-md'src={image}></img>
           </div>
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=ESnrn1kAD4E&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i&index=2")}
             className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>CSS Fundamentals</h1>
           <div className='h-[100px] w-[230px]'>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image2}></img>
           </div> 
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=ajdRvxDWH4w&list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW")}
             className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Java Script</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image3}></img>
           </div> 
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=ajdRvxDWH4w&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i&index=5")}
             className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Java Script Advanced</h1>
           <div className='h-[100px] w-[230px]'>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image4}></img>
           </div> 
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=3LRZRSIh_KE&t=35349s")}
             className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>React.js</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image5}></img>
           </div> 
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=T55Kb8rrH1g&list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH")}
             className='bg-white  hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Node.js</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image6}></img>
           </div> 
           </div>

            <div
            onClick={() => openCourse("https://www.youtube.com/watch?v=4TFA-vy_fdo&list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH&index=10")}
             className='bg-white hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>MongoDB</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image7}></img>
           </div> 
           </div>

         </div>
        </div>

     </div>
  
  )
}

export default Roadmap
