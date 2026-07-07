import React from 'react'
import Card from '../components/course/Card'
import { useState } from 'react'
import { Search } from 'lucide-react'

const Course = () => {

  const [selectedCategory, setSelectedCategory] = useState("Web Dev");
    
  return (
    <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen bg-gray-100 flex flex-col rounded-2xl'>
       <div className="flex justify-between items-center p-6">

    {/* Left */}
    <div>
      <h1 className="font-bold text-3xl whitespace-break-spaces">
        Courses<span className='text-blue-600'></span>
      </h1>
      <p className="text-gray-600">
        A Roadmap for you..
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
        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">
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

<div className="p-6">

  {/* Category Buttons */}
  <div className="flex gap-4 mb-6 flex-wrap">
     
    <button
  onClick={() => setSelectedCategory("Web Dev")}
  className={`px-5 py-2 rounded-full ${
    selectedCategory === "Web Dev"
      ? "bg-blue-600 text-white"
      : "bg-white border"
  }`}
>
  Web Dev
</button>
  

    
    <button
  onClick={() => setSelectedCategory("Python")}
  className={`px-5 py-2 rounded-full ${
    selectedCategory === "Python"
      ? "bg-blue-600 text-white"
      : "bg-white border"
  }`}
>
  Python
</button>

     
    <button
  onClick={() => setSelectedCategory("Java")}
  className={`px-5 py-2 rounded-full ${
    selectedCategory === "Java"
      ? "bg-blue-600 text-white"
      : "bg-white border"
  }`}
>
  Java
</button>
    

    <button
  onClick={() => setSelectedCategory("C++")}
  className={`px-5 py-2 rounded-full ${
    selectedCategory === "C++"
      ? "bg-blue-600 text-white"
      : "bg-white border"
  }`}
>
  C++
</button>
   
   <button
  onClick={() => setSelectedCategory("C")}
  className={`px-5 py-2 rounded-full ${
    selectedCategory === "C"
      ? "bg-blue-600 text-white"
      : "bg-white border"
  }`}
>
  C
</button>
</div>
</div>

  
  <Card selectedCategory={selectedCategory} />
    </div>
    
  )
}

export default Course
