import React from 'react'
import image from "../../assets/java.jpeg";
import image2 from "../../assets/ts.jpeg";
import image3 from "../../assets/as.jpeg";
import image4 from "../../assets/rec.jpeg";
import image5 from "../../assets/ll.jpeg";
import image6 from "../../assets/std.jpeg";
import image7 from "../../assets/tree.jpeg";
import image8 from "../../assets/hm.jpeg";
import image9 from "../../assets/ms.jpeg";
import { useState } from 'react';


const Roadmapdsa = ({
completedTopics,
setCompletedTopics,
updateProgress
}) => {

const topics = [
"Java Fundamentals",
"Time and Space Complexity",
"Arrays and Strings",
"Recursion and Backtracking",
"Linked Lists",
"Stacks and Queues",
"Trees and Graphs",
"Hashing and Hash Tables",
"Dynamic Programming",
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
     <div className='h-[350px]  bg-gray-100  overflow-y-scroll p-4 w-[430px] flex flex-col gap-5 font-semibold'>
     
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
      className={`px-3 py-1 rounded text-sm text-[#5B21B6] ${
        completedTopics.includes(topic)
          ? "bg-green-500 text-white"
          : "bg-[#DDD6FE]"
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

     <div className='h-[430px] w-1/2 p-3 m-3 bg-[#F3F0FF] rounded-2xl shadow-2xl flex flex-col gap-4'>
      <h1 className='font-bold text-2xl'>Recommended Videos</h1>

        <div className='h-[380px]  w-[480px] p-3 flex flex-col overflow-scroll gap-5 font-semibold'>

         <div
         onClick={() => openCourse("https://www.youtube.com/watch?v=yRpLlJmRo2w&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop")}
          className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Java Fundamentals</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] rounded-md'src={image}></img>
           </div>
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=9")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Time and Space Complexity</h1>
           <div className='h-[100px] w-[230px]'>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image2}></img>
           </div> 
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=NTHVTY6w2Co&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=10")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Arrays and Strings</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image3}></img>
           </div> 
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=u-HgzgYe8KA&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=18")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Recursion and Backtracking</h1>
           <div className='h-[100px] w-[230px]'>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image4}></img>
           </div> 
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=27")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Linked Lists</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image5}></img>
           </div> 
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=30")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Stacks and Queues</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image6}></img>
           </div> 
           </div>

            <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=32")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Trees and Graphs</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image7}></img>
           </div> 
           </div>

           <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=34")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Hash and Hasing Tables</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image8}></img>
           </div> 
           </div>


           <div  onClick={() => openCourse("https://www.youtube.com/watch?v=bQssdSrSGNE&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop&index=38")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer flex justify-between'>
           <h1>Dynamic Programming</h1>
           <div className='h-[100px] w-[230px] '>
            <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image9}></img>
           </div> 
           </div>



         </div>
        </div>

     </div>
  
  )
}

export default Roadmapdsa
