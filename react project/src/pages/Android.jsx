import React, { useState } from 'react'
import Pathapp from '../components/Appdev/Pathapp';
import Roadmapapp from '../components/Appdev/Roadmapapp';
import { useEffect } from 'react';
import { Search } from 'lucide-react';
// import Progressapp from '../components/Appdev/Progressapp';

const Android = () => {

  const userName = localStorage.getItem("userName");

   const topics = [
       "Introduction to App dev",
       "Dart Programming",
       "Flutter",
       "Widgets",
       "State Management",
       "Navigation and Routing",
       "HTTP and API Integration"
   ]

  const [completedTopics, setCompletedTopics] = useState([]);

// sending data to backend..


const updateProgress = async(topic) => {
       const response = await fetch("http://localhost:3000/update-progress-appdev", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: localStorage.getItem("email"),
      topic
    })
  });

  // after saving from update-progress backend sends the data and frontend receives


  const data = await response.json();  //it was an object so i have to make it json
  if (data.success) {
    setCompletedTopics(data.completedTopics);
  }

  console.log(data);
}

useEffect(() => {
   console.log("Fetching progress...");
  const fetchProgress = async () => {
    const response = await fetch(
      `http://localhost:3000/progress-appdev/${localStorage.getItem("email")}`
    );

    const data = await response.json();

    setCompletedTopics(data.completedTopics || []);
  };

  fetchProgress();
}, []);

const progressPercentage = Math.round(
(completedTopics.length / topics.length) * 100
);


  return (
<div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen bg-[#FFF7F8] flex flex-col rounded-2xl'>

 <div className="flex justify-between items-center p-6">

    {/* Left */}
    <div>
      <h1 className="font-bold text-3xl whitespace-break-spaces">
        Welcome back!<span className='text-[#F79B8A]'>{userName}</span>
      </h1>
      <p className="text-gray-600">
        Let's continue your coding journey
      </p>
    </div>

    {/* Right */}
    <div className="flex items-center gap-5">

      <div className="relative">
  <Search
    size={20}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
  />

      <input
        type="text"
        placeholder="Search anything"
        className="w-[300px] bg-white border-2 border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500"
      />
      </div>

      <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-md border border-gray-200">
        <div className="w-12 h-12 rounded-full bg-[#F79B8A] flex items-center justify-center text-white font-bold text-xl">
          {localStorage.getItem("userName")?.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">
            {localStorage.getItem("userName")}
          </h2>
          <p className="text-sm text-gray-500">
            Welcome Back 👋
          </p>
        </div>
      </div>

    </div>

  </div>

  <Pathapp progressPercentage = {progressPercentage}
  completedTopics={completedTopics} />

   <Roadmapapp
    completedTopics={completedTopics}
    setCompletedTopics={setCompletedTopics}
    updateProgress={updateProgress}
   />

</div>
  )
}

export default Android
