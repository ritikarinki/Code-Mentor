import React from 'react'
import image from "../../assets/py.jpeg";
import image2 from "../../assets/python2.jpeg";
import image3 from "../../assets/python3.jpeg";
import image4 from "../../assets/da.jpeg";
import image5 from "../../assets/st.jpeg";
import image6 from "../../assets/pr.jpeg";
import image7 from "../../assets/ml.jpeg";
import image8 from "../../assets/dl.jpeg";


const Roadmapdata = ({ completedTopics, setCompletedTopics, updateProgress }) => {

   const topics = [
  "Python Basics",
  "NumPy",
  "Pandas",
  "Data Visualization",
  "Statistics",
  "Probability",
  "Machine Learning Basics",
  "Deep Learning"
];


const markComplete = async (topic) => {
  // Logic to mark the topic as complete
  console.log(`Marked ${topic} as complete`);
  // setCompletedTopics([...completedTopics, topic]);

  if(completedTopics.includes(topic)) {
    return;
  }
   await updateProgress(topic);
}


const openCourse = (link) => {
  window.open(link, "_blank");
}



  return (
     <div className='  h-[500px] rounded-2xl m-4 relative top-[70px] flex '>
    
            <div className='w-1/2 bg-white rounded-2xl shadow-md p-3 m-3 h-[420px] flex flex-col gap-3'>
         <h1 className='font-bold text-2xl'>Web Development Roadmap</h1>
         <div className='h-[350px]  bg-[#F1FBFB]  overflow-y-scroll p-4 w-[430px] flex flex-col gap-5 font-semibold'>
         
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
          className={`px-3 py-1 rounded text-sm text-[#0F766E] ${
            completedTopics.includes(topic)
              ? "bg-green-500 text-white"
              : "bg-[#CDEFEA]"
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
    
         <div className='h-[430px] w-1/2 p-3 m-3  bg-[#F1FBFB] rounded-2xl shadow-2xl flex flex-col gap-4'>
          <h1 className='font-bold text-2xl'>Recommended Videos</h1>
    
            <div className='h-[380px] bg-[#F1FBFB] w-[480px] p-3 flex flex-col overflow-scroll gap-5 font-semibold'>
    
             <div
             onClick={() => openCourse("https://www.youtube.com/watch?v=t2_Q2BRzeEE&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0")}
              className='bg-white hover:scale-105 rounded-2xl pl-4 transition-all cursor-pointer flex justify-between'>
               <h1>Python Basics</h1>
               <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] rounded-md'src={image}></img>
               </div>
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=Rbh1rieb3zc")} className='bg-white hover:scale-105 rounded-2xl pl-4 transition-all cursor-pointer flex justify-between'>
               <h1>Numpy</h1>
               <div className='h-[100px] w-[230px]'>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image2}></img>
               </div> 
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=RhEjmHeDNoA")} className='bg-white hover:scale-105 rounded-2xl transition-all pl-4 cursor-pointer flex justify-between'>
               <h1>Pandas</h1>
               <div className='h-[100px] w-[230px] '>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image3}></img>
               </div> 
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=_YWwU-gJI5U")} className='bg-white hover:scale-105 rounded-2xl transition-all pl-4 cursor-pointer flex justify-between'>
               <h1>Data Visualisation</h1>
               <div className='h-[100px] w-[230px]'>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md ' src={image4}></img>
               </div> 
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=cECVvmFOKFc")} className='bg-white hover:scale-105 rounded-2xl transition-all pl-4 cursor-pointer flex justify-between'>
               <h1>Statistics</h1>
               <div className='h-[100px] w-[230px] '>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image5}></img>
               </div> 
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=KEhWSpdMCVk&list=PLVgEzPHodXi1wT9OK8B_W6Hs8Xc-gaG6N")} className='bg-white hover:scale-105 rounded-2xl transition-all cursor-pointer pl-4 flex justify-between'>
               <h1>Probability</h1>
               <div className='h-[100px] w-[230px] '>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image6}></img>
               </div> 
               </div>
    
                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=1L420xXpDTg")} className='bg-white hover:scale-105 rounded-2xl transition-all pl-4 cursor-pointer flex justify-between'>
               <h1>Machine Learning</h1>
               <div className='h-[100px] w-[230px] '>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image7}></img>
               </div> 
               </div>

                <div  onClick={() => openCourse("https://www.youtube.com/watch?v=losbBdEjyN4")} className='bg-white hover:scale-105 rounded-2xl transition-all pl-4 cursor-pointer flex justify-between'>
               <h1>Deep Learning</h1>
               <div className='h-[100px] w-[230px] '>
                <img className = 'object-cover h-[100px] overflow-y-auto rounded-md' src={image8}></img>
               </div> 
               </div>
    
             </div>
            </div>
    
         </div>
      
      )
    }
    
    export default Roadmapdata
    
