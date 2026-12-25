
import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {

  return (
    <div className='h-full shrink-0 overflow-hidden relative w-60 rounded-4xl'>

      <img
        className='h-full w-full object-cover'
        src={props.user.img}
        alt="User"
      />

      <Rightcardcontent
        user={props.user}
        index={props.index}
      />

    </div>
  )
}

export default Rightcard
