import React from 'react'
import image from "../../assets/comp2.png";
import projectImage from "../../assets/project.png";
import streakImage from "../../assets/streak.png";

const Progressdata = ({ progressPercentage , completedTopics }) => {
  return (
    <div className='h-[320px] w-[300px] p-4 bg-white rounded-md shadow-md'>
      <h1 className='font-bold text-2xl'>Overall Progress</h1>

      <div className='w-[100px] h-[100px] relative left-16 top-3 rounded-full bg-[#D7F5F1] flex items-center justify-center'>
        <span className='text-2xl font-bold'>
          {progressPercentage}%
        </span>
      </div>
 <div className="p-3 flex flex-col gap-5">
         <h2 className="text-gray-600 font-medium">
           Keep it up! You're doing Great.
         </h2>
       
         <div className="flex flex-col gap-4 text-gray-600">
       
           {/* Videos Completed */}
           <div className="flex justify-between items-center">
             <div className="flex items-center gap-2">
               <img
                 src={image}
                 alt="Completed"
                 className="w-6 h-6 object-contain"
               />
               <span>Videos Completed</span>
             </div>
       
             <span>{completedTopics.length}/8</span>
           </div>
       
           {/* Projects Completed */}
           <div className="flex justify-between items-center">
             <div className="flex items-center gap-2">
               <img
                 src={projectImage}
                 alt="Projects"
                 className="w-6 h-6 object-contain"
               />
               <span>Projects Completed</span>
             </div>
       
             <span>0/3</span>
           </div>
       
           {/* Current Streak */}
           <div className="flex justify-between items-center">
             <div className="flex items-center gap-2">
               <img
                 src={streakImage}
                 alt="Streak"
                 className="w-6 h-6 object-contain"
               />
               <span>Current Streak</span>
             </div>
       
             <span>1 day</span>
           </div>
       
         </div>
       </div>
       </div>
  
  );
};


export default Progressdata
