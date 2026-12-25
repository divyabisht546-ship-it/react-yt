// import React from 'react'
// // yehh ekk function haii joo ek value erturn kar raha haiijo hamme dikhegaa 
// // yaha pehh accept karegii 
// const Card = (props) => {
//   console.log(props);
//   return (
//     <div>
//       <div className="card">
//         <h1>hello</h1>
//         <img src="https://images.unsplash.com/photo-1794246561495-d69e5d7d5668?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"></img>
//         <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
//         <button>View Profile</button>
//       </div>
//     </div>
//   )
// }

// export default Card
const Card = (props) => {
  // agar name chahiye tohh props.user
  // console.log(props.age);
console.log(props);
  return (
   
      <div>
        <div className="card">
          {/* agar hamme ek particular value daalni haii  yhehh likhke  <h1>{props.user}</h1> hamare
          card maii value show hogi props.user*/}
        <h1>{props.user}</h1>
        <img src="https://images.unsplash.com/photo-1794246561495-d69e5d7d5668?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"></img>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card;
