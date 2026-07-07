import React from 'react'
import Main from './Main';
import Header from './Header';
import Bottom from './Bottom';
import Section2a from './Section2a';

const Section2 = () => {
  return (
    <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen bg-gray-100 flex flex-col rounded-2xl '>
     <Header />
     <Main /> 
     <Bottom />
     <Section2a/>
    </div>
  )
}

export default Section2
