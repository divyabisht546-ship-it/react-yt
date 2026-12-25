
import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {

  return (
    <div id='right'className='h-full w-1/2 min-w-0 p-2 flex overflow-x-auto flex-nowrap gap-6'>

      {props.users.map((user, idx) => {
        return (
          <Rightcard
            key={idx}
            user={user}
            index={idx}
          />
        )
      })}

    </div>
  )
}

export default Rightcontent
