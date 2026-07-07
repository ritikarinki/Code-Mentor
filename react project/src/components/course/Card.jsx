import React from "react";

import htmlImg from "../../assets/html tutorial.jpeg";
import cssImg from "../../assets/css.jpeg";
import jsImg from "../../assets/js.jpeg";
import reactImg from "../../assets/react.jpeg";
import nodeImg from "../../assets/nodejs.jpeg";
import pyImg from "../../assets/python.jpeg";
import pyImg2 from "../../assets/python2.jpeg";
import pyImg3 from "../../assets/python3.jpeg";
import pyImg4 from "../../assets/python4.jpeg"
import pyImg5 from "../../assets/python5.jpeg"
import pyImg6 from "../../assets/python6.jpeg"
import javaImg from "../../assets/java.jpeg"
import cImg from "../../assets/c++.jpeg"
import c2Img from "../../assets/c++2.jpeg"
import c3Img from "../../assets/c.jpeg"
import caImg from "../../assets/ca.jpeg"
import moImg from "../../assets/mo.png"





const Card = ({ selectedCategory }) => {

const coursedata = {
  "Web Dev" : [
{
title: "HTML Basics",
image: htmlImg,
lessons: 12,
progress: 100,
link :"https://www.youtube.com/watch?v=HcOc7P5BMi4&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i"
},
{
title: "CSS Fundamentals",
image: cssImg,
lessons: 15,
progress: 75,
link:"https://www.youtube.com/watch?v=ESnrn1kAD4E&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i&index=2"
},
{
title: "JavaScript Basics",
image: jsImg,
lessons: 18,
progress: 40,
link:"https://www.youtube.com/watch?v=ajdRvxDWH4w&list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW"
},
{
title: "React.js",
image: reactImg,
lessons: 20,
progress: 0,
link:"https://www.youtube.com/watch?v=3LRZRSIh_KE&t=35349s"
},
{
title: "Node.js",
image: nodeImg,
lessons: 22,
progress: 0,
link:"https://www.youtube.com/watch?v=T55Kb8rrH1g&list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH"
},
{
title: "MongoDB",
image: moImg,
lessons: 14,
progress: 0,
link:"https://www.youtube.com/watch?v=4TFA-vy_fdo&list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH&index=10"
}
],
 "Python": [
    {
      title: "Python Basics",
      image: pyImg,
      lessons: 10,
      progress: 0,
      link:"https://www.youtube.com/watch?v=62eeQhh7SrI"
    },
    {
      title: "OOP in Python",
      image:pyImg2 ,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=XV-lIaO00H8"
    },
    {
      title: "Pandas in Python ",
      image:pyImg3 ,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=RhEjmHeDNoA"
    },
    {
      title: "Numpy in Python ",
      image:pyImg4 ,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=Rbh1rieb3zc"
    },
    {
      title: "Projects in Python ",
      image:pyImg5 ,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=NpmFbWO6HPU"

    },
    {
      title: "ai Projects in Python ",
      image:pyImg6 ,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=MBGhJFTULBo"
    }
  ],

  "Java": [
    {
      title: "Java Basics",
      image: javaImg,
      lessons: 39,
      progress: 0,
      link:"https://www.youtube.com/watch?v=yRpLlJmRo2w&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop"
    }
  ],

  "C++": [
    {
      title: "C++ Basics",
      image: cImg,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=e7sAf4SbS_g"
    },
    {
      title: "Oops in C++",
      image: c2Img,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=mlIUKyZIUUU"
    }
  ],

  "C": [
    {
      title: "C Programming",
      image: c3Img,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=qmkCmfLJENU&t=9058s"
    },
    {
      title: "Advance C Programming ",
      image: caImg,
      lessons: 12,
      progress: 0,
      link:"https://www.youtube.com/watch?v=irqbmMNs2Bo&t=33736s"
    }
  ]
};
const courses = coursedata[selectedCategory] || [];

const openCourse = (link) => {
  window.open(link, "_blank");
}


return ( <div className="grid grid-cols-3 gap-6 p-6">

  {courses.map((course, index) => (

    <div 
      key={index}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer"
    >

      <img
        src={course.image}
        alt={course.title}
        className="w-full h-40 object-cover"
      />

      <div className="p-4 flex flex-col gap-3">

        <h2 className="font-bold text-xl">
          {course.title}
        </h2>

        <p className="text-gray-500">
          {course.lessons} Lessons
        </p>

       
         
        

        <button onClick={() => openCourse(course.link)}
        className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600">
          Start Learning
        </button>

      </div>

    </div>

  ))}

</div>


);
};

export default Card;
