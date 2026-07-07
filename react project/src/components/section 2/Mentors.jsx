import React from 'react'

const Mentors = () => {
  return (
    <div className='w-[350px] ml-6 h-[280px] relative rounded-2xl shadow-2xl p-2 top-12 left-0 bg-white'>
     <h1 className='font-bold'>Top Mentors</h1> 
     <div className=' w-11/12 h-[240px] relative left-3 flex flex-col justify-evenly'>
      <div className='w-full h-16 rounded-2xl flex flex-row gap-2 p-3 bg-gray-100 b-2-gray-300'>
          <div className='h-10 w-10 rounded-full overflow-hidden bg-amber-200'>
            <img className='object-contain rounde-full' src = "https://pbs.twimg.com/profile_images/1828452192107253760/LgHYdkkd_400x400.jpg"></img>
          </div>
          <div>
          <h1 className='font-bold'>Shraddha Khapra</h1>
          <p>Full Stack Developer</p>
          </div>
          </div>

      <div className='w-full h-16 rounded-2xl flex flex-row gap-2 p-3 bg-gray-100'>
        <div className='h-10 w-10 rounded-full overflow-hidden bg-amber-200'>
            <img className='object-contain rounde-full' src = "https://tse3.mm.bing.net/th/id/OIP.TZbQVOG1mM-K1dAM1DUF6QHaHa?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3"></img>
          </div>
          <div>
          <h1 className='font-bold'>Sheryians Coding School</h1>
          <p>Full Stack Developer</p>
          </div> 
      </div>
      <div className='w-full h-16 rounded-2xl flex flex-row gap-2 p-3 bg-gray-100 '>
       <div className='h-10 w-10 rounded-full overflow-hidden bg-amber-200'>
            <img className='object-contain rounde-full' src = "https://tse4.mm.bing.net/th/id/OIP.plhlkytPg5i7LTBXKc_N-wAAAA?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3"></img>
          </div>
          <div>
          <h1 className='font-bold'>Code With Harry</h1>
          <p>Full Stack Developer</p>
          </div>  
      </div>
      
     </div>
    </div>
  )
}

export default Mentors
