import React from 'react'
import Pathdata from '../components/Datascience/Pathdata'
import Roadmapdata from '../components/Datascience/Roadmapdata'
import { useState } from 'react'
import { useEffect } from 'react'
import { Search } from 'lucide-react';



const Ai = () => {

  const userName = localStorage.getItem("userName");

   const topics = [
  "Python Basics",
  "NumPy",
  "Pandas",
  "Data Visualization",
  "Statistics",
  "Probability",
  "Machine Learning Basics",
  "Supervised Learning",
  "Unsupervised Learning",
  "Deep Learning"
];

  const [completedTopics, setCompletedTopics] = useState([]);

  const progressPercentage = Math.round(
(completedTopics.length / topics.length) * 100
);

  const updateProgress = async (topic) => {
  
    const response = await fetch("http://localhost:3000/update-progress-aidev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: localStorage.getItem("email"),
        topic
      })
    });
  
    const data = await response.json();
    if (data.success) {
      setCompletedTopics(data.completedTopics);
    }
  
    console.log(data);
  };
  
  useEffect(() => {
     console.log("Fetching progress...");
    const fetchProgress = async () => {
      const response = await fetch(
        `http://localhost:3000/progress-aidev/${localStorage.getItem("email")}`
      );
  
      const data = await response.json();
  
      setCompletedTopics(data.completedTopics || []);
    };
  
    fetchProgress();
  }, []);


  return (
    <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen bg-[#F6FCFC] flex flex-col rounded-2xl'>


  <div className="flex justify-between items-center p-6">

    {/* Left */}
    <div>
      <h1 className="font-bold text-3xl whitespace-break-spaces">
        Welcome back!<span className='text-[#0F766E]'> {userName}</span>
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
        <div className="w-12 h-12 rounded-full bg-[#0F766E] flex items-center justify-center text-white font-bold text-xl">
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
  
    <Pathdata progressPercentage={progressPercentage}
    completedTopics={completedTopics} />

  <Roadmapdata
    completedTopics={completedTopics}
    setCompletedTopics={setCompletedTopics}
     updateProgress={updateProgress}
  />
    </div>

  )
}

export default Ai
