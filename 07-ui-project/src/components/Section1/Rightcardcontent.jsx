import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
      <h2 className='bg-white text-xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>
        {props.index + 1}
      </h2>

      <div>
        <p className='text-xl text-white mb-14 leading-normal'>
          {props.user.intro || 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'}
        </p>

        <div className='flex justify-between'>
          <div className='flex gap-2'>
            <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>
              {props.user.tag}
            </button>
            <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rightcardcontent