import React from 'react'
import Herotext from './Herotext'
import Arrow from './Arrow'

const Leftcontent = () => {
  return (
    <div className='h-full w-1/2 min-w-0 flex flex-col justify-between py-4 overflow-hidden'>
      <Herotext />
      <Arrow />
    </div>
  )
}

export default Leftcontent