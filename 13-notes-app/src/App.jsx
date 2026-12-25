// import React, { useState } from 'react'

// const App = () => {
//   const[title,settitle]=useState('');
//   const[details,setDetails]=useState('');
//   const[task,settask]=useState([]);
//   const submithandler = (e) => {
//     e.preventDefault();
//     console.log(title,details);
//     const copytask=[...task];
//    copytask.push({title,details});
//    settask(copytask)
//    console.log(copytask);
//     setDetails('');
//     settitle('');
//   }
//   return (
//     <div>
      
//         onSubmit={(e) => submithandler(e)}
//         className='flex flex-col gap-4 items-start p-10 w-full lg:w-1/2'
//       >
//         {/* pehlee input for heading */}
//         <input
//           type="text"
//           placeholder='Enter Notes Heading'
//           className='px-5 py-2 border-2 rounded w-full' value={title} onChange={(e)=>{
//             settitle(e.target.value);
//           }}

//         />
//         {/* DETAIED VALA INPUT */}
//         <textarea
//         type="text"
//           placeholder='Write Details'
//           className='px-5 py-2 border-2 rounded w-full h-32'
// value={details} onChange={(e)=>{
//   setDetails(e.target.value)
// }}
//         />
//         {/* yehhh dekhnee kee liye button kii movement we use active here */}
//   <button className='bg-white font-medium active:bg-black w-full outline-none text-black px-5 py-2 rounded'>
//           Add notes
//         </button>
//       </form>

//       {/* Notes: chhoti screen par neeche, badi screen par right */}
//       <div className='w-full lg:w-1/2 p-10 border-t-2 lg:border-t-0 lg:border-l-2'>
//         <h2 className='text-xl font-bold'>Your Notes</h2>
//         <div className='flex flex-wrap gap-5 mt-5'>
//           {/* {task.map(function(){
//             return 'hero'
//           })}  jitne baar karogee utnee baar aayegaaa*/ }
//        {task.map(function(elem,idx){
//         return <div key={idx} className="h-52 w-40 rounded-xl bg-cover  text-black p-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQda8VrMS4guu92TIvhpL0UIUVTwUk-L7XrQr9V3SYIA&s=10')">
//           <h3>{elem.title}</h3>
//         <p>{elem.details}</p>
//         </div>
//        })}
//         </div>
//       </div>

//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'
const App = () => {
  const [title, settitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, settask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    // console.log(title, details);

    const copytask = [...task];
    copytask.push({ title, details });

    settask(copytask);

    console.log(copytask);

    setDetails('');
    settitle('');
  }
const deletenote=(idx)=>{
  const copytask=[...task];
// slice kee through naa delete kar sakte haii hamm easily
 copytask.splice(idx,1);
 settask(copytask);
}
  return (
    <div className='flex flex-col lg:flex-row min-h-screen'>

      {/* FORM */}
      <form
        onSubmit={(e) => submithandler(e)}
        className='flex flex-col gap-4 items-start p-10 w-full lg:w-1/2'
      >

        {/* Heading input */}
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 border-2 rounded w-full'
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        {/* Details input */}
        <textarea
          placeholder='Write Details'
          className='px-5 py-2 border-2 rounded w-full h-32'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        {/* Add Notes button */}
        <button
          type="submit"
          className='bg-gray-700 font-medium active:bg-black w-full outline-none text-white px-5 py-2 rounded'
        >
          Add notes
        </button>

      </form>

      {/* YOUR NOTES */}
      <div className='w-full lg:w-1/2 p-10 border-t-2 lg:border-t-0 lg:border-l-2'>

        <h2 className='text-xl font-bold'>Your Notes</h2>

        <div className='flex flex-wrap gap-5 mt-5'>

          {task.map(function(elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 w-40 rounded-xl bg-cover text-black p-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQda8VrMS4guu92TIvhpL0UIUVTwUk-L7XrQr9V3SYIA&s=10')]"
              >
                <h3>{elem.title}</h3>
                <p>{elem.details}</p>
                <div>
                  <button onClick={()=>{
                    deletenote(idx);
                  }} className=' w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white m-3 p-3.5'>delete note</button>
                </div>
              </div>
            )
          })}

        </div>

      </div>

    </div>
  )
}

export default App
1