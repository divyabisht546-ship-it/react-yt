import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1content'
const Section1 = (props) => {
  return (
    <div className='h-screen w-full overflow-hidden flex flex-col'>
      section1
      <Navbar/>
      <Page1content users={props.users}/>
    </div>
  )
}

export default Section1
