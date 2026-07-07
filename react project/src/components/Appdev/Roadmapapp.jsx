import React from 'react'
import image from "../../assets/appdev.jpeg";
import image2 from "../../assets/dart.jpeg";
import image3 from "../../assets/flutter.jpeg";
import image4 from "../../assets/widget.jpeg";
import image5 from "../../assets/sm.jpeg";
import image6 from "../../assets/na.png";
import image7 from "../../assets/ht.png";

const Roadmapapp = ({
  completedTopics,
setCompletedTopics,
updateProgress
}) => {

   const topics = [
       "Introduction to App dev",
       "Dart Programming",
       "Flutter",
       "Widgets",
       "State Management",
       "Navigation and Routing",
       "HTTP and API Integration"
   ]

const markComplete = async (topic) => {
  console.log("Clicked:", topic);
  //  setCompletedTopics([...completedTopics, topic]);
  
  if (completedTopics.includes(topic)) {
    return;
  }
  await updateProgress(topic);
};
console.log(completedTopics);

const openCourse = (link) => {
  window.open(link, "_blank");
}



  return (
     <div className='  h-[500px] rounded-2xl m-4 relative top-[70px] flex '>

        <div className='w-1/2 bg-white rounded-2xl shadow-md p-3 m-3 h-[420px] flex flex-col gap-3'>
     <h1 className='font-bold text-2xl'>App Development Roadmap</h1>
     <div className='h-[350px]  bg-[#FFF7F8]  overflow-y-scroll p-4 w-[430px] flex flex-col gap-5 font-semibold'>
      {topics.map((topic) => (
        <div
        key={topic}
    className="flex items-center justify-between  bg-white p-2 rounded">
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
      className={`px-3 py-1 rounded text-sm text-[#C84F71] ${
        completedTopics.includes(topic)
          ? "bg-green-500 text-white"
          : "bg-[#F7C8D0]"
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

      <div className='h-[430px] w-1/2 p-3 m-3 bg-[#FFF4F6] shadow-2xl rounded-2xl flex flex-col gap-4'>
      <h1 className='font-bold text-2xl'>Recommended Videos</h1>

      <div className='h-[380px]   w-[480px] p-3 flex flex-col overflow-y-scroll gap-5 font-semibold'>
      <div
      onClick={() => openCourse("https://www.youtube.com/watch?v=7nQsQ0rvYqQ")}
       className='bg-white hover:scale-105 pl-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex justify-between'>
                 <h1>Introduction to App Development</h1>
                 <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image}></img>
                 </div>
                 </div>
      
                  <div
                   onClick={() => openCourse("https://www.youtube.com/watch?v=2Dv28R7p70o&t=1865s")}
                   className='bg-white hover:scale-105 pl-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300   cursor-pointer flex justify-between'>
                 <h1>Dart Programming</h1>
                 <div className='h-[100px] w-[230px]'>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image2}></img>
                 </div> 
                 </div>
      
                  <div
                   onClick={() => openCourse("https://www.youtube.com/watch?v=BhsOBI08-rw")}
                   className='bg-white hover:scale-105 pl-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex justify-between'>
                 <h1>Flutter Development</h1>
                 <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image3}></img>
                 </div> 
                 </div>
      
                  <div
                   onClick={() => openCourse("https://www.youtube.com/watch?v=BhsOBI08-rw")}
                  className='bg-white hover:scale-105 pl-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex justify-between'>
                 <h1>Widgets</h1>
                 <div className='h-[100px] w-[230px]'>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image4}></img>
                 </div> 
                 </div>
      
                  <div
                   onClick={() => openCourse("https://www.youtube.com/watch?v=EFSFfEtznmU")}
                   className='bg-white hover:scale-105 pl-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex justify-between'>
                 <h1>State Management</h1>
                 <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image5}></img>
                 </div> 
                 </div>
      
                  <div
                  onClick ={() => openCourse("https://www.youtube.com/watch?v=Xnp6ptZVs1g")}
                   className='bg-white hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
                 <h1>Navigation</h1>
                 <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image6}></img>
                 </div> 
                 </div>
      
                  <div
                   onClick ={() => openCourse("https://www.youtube.com/watch?v=wr8WsNVxybY")}
                   className='bg-white hover:scale-105 pl-4 rounded-2xl transition-all cursor-pointer flex justify-between'>
                 <h1>HTTP and APIs</h1>
                 <div className='h-[100px] w-[230px] '>
                  <img className = 'object-cover h-[100px] overflow-y-auto rounded-md'src={image7}></img>
                 </div> 
                 </div>
      
      </div>

      </div>
    </div>
  )
}

export default Roadmapapp
