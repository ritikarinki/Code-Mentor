import React from 'react';
import { data, useNavigate } from 'react-router-dom';
import image from '../assets/book.webp'
import image2 from '../assets/tick.webp'
import image3 from '../assets/fire.png'
import image4 from '../assets/trophy.webp'
import image5 from '../assets/shield.webp'
import image6 from '../assets/shield2.png'

import image7 from '../assets/shield4.jpg'
import { useState, useEffect } from 'react';



const Profile = () => {

  const [profile, setProfile] = useState({
  coursesEnrolled: 0,
  streak: 0,
  totalQuestions: 0,
  xp: 0,
  achievements: [],
  coursesCompleted: 0,
  pathchoosed:[],

});

  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");
  const gmail = localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("email");
    navigate("/login");
  };
  console.log(gmail);

 useEffect(() => {
      const fetchProfile = async () => {
          const response = await fetch(
      `http://localhost:3000/profile/${localStorage.getItem("email")}`
    );
     const data = await response.json();

     setProfile(data);

      }
      fetchProfile();
       
  }, []);
  console.log(profile);

  const problemSolverUnlocked =
  profile.achievements?.includes("Problem Solver");

  const streakMasterUnlocked =
  profile.achievements?.includes("Streak Master");

  const xpMasterUnlocked =
  profile.achievements?.includes("XP Master");


   

  return (
  
    <div className="relative left-70 top-3 flex flex-col gap-5 max-w-6xl min-h-screen bg-blue-100 p-8">
       <div className='flex justify-between p-4 px-6 relative top-0'>
    <div>
      <h1 className='font-bold text-3xl'>
        Profile
      </h1>
      <p>Let's continue your coding journey</p>
    </div>
    </div>
      
      <div className="bg-white rounded-2xl p-8 shadow-md max-w-5xl flex items-center justify-between h-[200px]">
        <div className=' w-[500px] h-[150px] flex gap-8 items-center'>

          <div className='w-28 h-28 rounded-full'>
            <img src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'></img>
          </div>

          <div className=' w-[300px] h-[150px] p-1 flex flex-col gap-1'>
            <h1 className='font-bold text-3xl'> {userName}</h1>
            <h2>{gmail}</h2>
            <p className='text-gray-500 '><p>{profile.pathchoosed ? profile.pathchoosed.join(", ") : ""}</p></p>
            <button onClick={handleLogout}
             className='bg-blue-500 p-2 rounded-md'>Logout</button>
          </div>
        </div>
       <div
  className="w-[320px] h-[150px] rounded-2xl p-6 flex flex-col justify-between shadow-sm"
  style={{
    background: "linear-gradient(135deg, #DBEAFE, #EFF6FF)",
  }}
>
  <h1 className="text-6xl text-blue-600 font-serif leading-none">
    ❝
  </h1>

  <p className="text-gray-700 text-lg font-medium leading-relaxed">
    Consistency is the key to mastering programming.
  </p>

  <div className="flex justify-end">
    <span className="text-6xl text-blue-600 font-serif leading-none">
      ❞
    </span>
  </div>
</div>
        </div>

        <div className='p-8 max-w-5xl flex  items-center justify-between h-[200px]'>

       

      
       <div className="w-[230px] h-[210px] bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-blue-500 p-5 flex flex-col justify-between">

  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
    <img className="w-8 h-8 object-contain" src={image} alt="Courses" />
  </div>

  <div>
    <h1 className="text-4xl font-bold text-gray-800">
      {profile.coursesEnrolled}
    </h1>

    <p className="text-gray-500 mt-1">
      Courses Enrolled
    </p>
  </div>

  <a
    href="/courses"
    className="text-blue-600 font-semibold hover:text-blue-700 transition"
  >
    View Courses →
  </a>

</div>
<div className="w-[230px] h-[210px] bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-green-500 p-5 flex flex-col justify-between">

  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
    <img className="w-8 h-8 object-contain" src={image2} alt="Courses" />
  </div>

  <div>
    <h1 className="text-4xl font-bold text-gray-800">
      {profile.totalQuestions}
    </h1>

    <p className="text-gray-500 mt-1">
      Problem Solved
    </p>
  </div>

  <a
    href="/practice"
    className="text-blue-600 font-semibold hover:text-green-700 transition"
  >
   Solve Questions →
  </a>

</div>
<div className="w-[230px] h-[210px] bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-orange-500 p-5 flex flex-col justify-between">

  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
    <img className="w-8 h-8 object-contain" src={image3} alt="Courses" />
  </div>

  <div>
    <h1 className="text-4xl font-bold text-gray-800">
      {profile.streak}
    </h1>

    <p className="text-gray-500 mt-1">
      Current Streak
    </p>
  </div>

  <a
    href=""
    className="text-blue-600 font-semibold hover:text-orange-500 transition"
  >
    Keep it up !
  </a>

</div>

        <div className="w-[230px] h-[210px] bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-blue-500 p-5 flex flex-col justify-between">

  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
    <img className="w-8 h-8 object-contain" src={image4} alt="Courses" />
  </div>

  <div>
    <h1 className="text-4xl font-bold text-gray-800">
      {profile.xp}
    </h1>

    <p className="text-gray-500 mt-1">
      XP Points
    </p>
  </div>

  <a
    href=""
    className="text-blue-600 font-semibold hover:text-blue-700 transition"
  >
    Excellent!
  </a>

</div>
</div>

    


     
        <div className=' bg-white shadow-md rounded-md p-4 max-w-5xl gap-3 flex flex-col h-[280px]'>

          <h1 className='font-bold text-2xl'>Achievements</h1>
          

         <div className='flex justify-between'>
         <div
          className={`w-[220px] h-[200px] bg-gray-100 border-gray-300  border-2  flex flex-col gap-2 p-4 items-center rounded-2xl
          ${
    profile.coursesCompleted >= 1
      ? "bg-white"
      : "bg-gray-100 opacity-70"
  }`}
          >
        
          <div className='h-[60px] w-[60px]  rounded-full'>
            <img src = {image5}></img>
          </div>
          <div className=' flex flex-col gap-1'>
           <h1 className='text-2xl font-bold text-center'>First Step</h1>
           <h1 className='text-gray-400 text-center '>Completed your first course</h1>
           <div className='flex'>
           <h2
  className={
    profile.coursesCompleted >= 1
      ? "text-green-600 font-bold"
      : "text-gray-500 font-bold"
  }
>
  {profile.coursesCompleted >= 1 ? "Unlocked" : "Locked"}
</h2>
           
           </div>
      
          </div>
        </div>


<div className={`w-[220px] h-[200px] border-2 rounded-2xl flex flex-col gap-2 p-4 items-center ${
    problemSolverUnlocked
      ? "bg-white border-green-300"
      : "bg-gray-100 border-gray-300 opacity-70"
  }`}
>
  <div className="h-[60px] w-[60px] bg-white rounded-full">
    <img
      src={image6}
      className={problemSolverUnlocked ? "" : "grayscale opacity-50"}
    />
  </div>

  <div className="flex flex-col gap-1">
    <h1 className="text-2xl font-bold text-center">
      Problem Solver
    </h1>

    <h1 className="text-gray-400 text-center">
      Solved 10 Practice Problems
    </h1>

    <h2
      className={
        problemSolverUnlocked
          ? "text-green-600 font-bold text-center"
          : "text-red-500 font-bold text-center"
      }
    >
      {problemSolverUnlocked ? "Unlocked" : "Locked"}
    </h2>
  </div>
</div>

        <div
  className={`w-[220px] h-[200px] border-2 rounded-2xl flex flex-col gap-2 p-4 items-center ${
    streakMasterUnlocked
      ? "bg-white border-green-300"
      : "bg-gray-100 border-gray-300 opacity-70"
  }`}
>
  <div className="h-[60px] w-[60px] bg-white rounded-full">
    <img
      src={image6}
      className={streakMasterUnlocked ? "" : "grayscale opacity-50"}
    />
  </div>

  <div className="flex flex-col gap-1">
    <h1 className="text-2xl font-bold text-center">
      Streak Master
    </h1>

    <h1 className="text-gray-400 text-center">
      Maintained a 7-day Streak
    </h1>

    <h2
      className={
        streakMasterUnlocked
          ? "text-green-600 font-bold text-center"
          : "text-red-500 font-bold text-center"
      }
    >
      {streakMasterUnlocked ? "Unlocked" : "Locked"}
    </h2>
  </div>
</div>

        
        <div
  className={`w-[220px] h-[200px] border-2 rounded-2xl flex flex-col gap-2 p-4 items-center ${
    xpMasterUnlocked
      ? "bg-white border-green-300"
      : "bg-gray-100 border-gray-300 opacity-70"
  }`}
>
  <div className="h-[60px] w-[60px] bg-white rounded-full">
    <img
      src={image6}
      className={xpMasterUnlocked ? "" : "grayscale opacity-50"}
    />
  </div>

  <div className="flex flex-col gap-1">
    <h1 className="text-2xl font-bold text-center">
        Quick Learner
    </h1>

    <h1 className="text-gray-400 text-center">
      Earned 100 XP Points
    </h1>

    <h2
      className={
        xpMasterUnlocked
          ? "text-green-600 font-bold text-center"
          : "text-red-500 font-bold text-center"
      }
    >
      {xpMasterUnlocked ? "Unlocked" : "Locked"}
    </h2>
  </div>
</div>
</div>

        </div>


      </div>

    
  );
};

export default Profile;