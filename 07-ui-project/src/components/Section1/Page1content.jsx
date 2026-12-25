// import React from 'react'
// import Leftcontent from './Leftcontent'
// import Rightcontent from './Rightcontent'

// const Page1content = () => {
//   return (
//     <div className='py-10 h-[90vh] flex items-center gap-10 h-[90vh]'>
//       page1content
//       <Leftcontent/>
//     <Rightcontent/>
//     </div>
//   )
// }

// export default Page1content
import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {

  return (
    <div className='flex-1 min-h-0 px-10 py-6 flex gap-10'>
      {/* yahan se "page1content" text hata diya */}
      <Leftcontent />
      <Rightcontent users={props.users}/>
    </div>
  )
}

export default Page1content