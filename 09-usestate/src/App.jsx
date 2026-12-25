// dekhoo yaha pehh hammm baat kar rahe haii hooks kiii 
//Hooks are special functions that let a function component "hook into" React features like state and lifecycle, which previously only class components could use
//COMMON HOOKS- 
// USESTATE->used when change in state exx messafes 7 see 8 ho gayee change in state huaa
// USEEFFECT->truck kii tarah pure rooad maiii chal raha haii side maiii chalega biscycle maiii tohh side kii
// USEREF->REFERENCE KEE THODAA [YOU]-> SEEE SIDHAA REACT NAHI USE KAR SAKTEE HAMME KARNA HOGAA REACT KAISA HOGAA [YOU]->[REACT]->[WEBSITE]
//UESMEMO ANDD USECALLBACK-> OPTIMIZATION KEE LIYEE USEDD HOTAA HAII
//USECONTEXT->YEHH GLOBALLY DATA KO USE KARNEE KEE LIYEE
//ismee hamm useee karenge usestate hooks
//    <h1>VALUE OF A IS 20</h1>
//       <button onClick={()=>{
//         console.log(a);
//         a++;
//  console.log(a);
//       }}>CLICK</button> issee hamm log let kee through change karr rahee haii 
// usestate sniipet->const[num,setnum]=useState(0);
// import React, { useState } from 'react'
// const App = () => {
//   const[num,setnum]=useState(0); //num intial value haii ->0
//   //Cannot redeclare block-scoped variable 'setnum'.
//   const[user,username]=useState('radha');
//   //arrray change
//   const[users,userslist]=useState([10,20,30]);
//   function changenum(){
//     // num kii value change kardii
//     // hamm khud se set nahi karsajte tohh hamne usestate ka use karke react ko bolaa ki value ko change kardooo
// setnum(90);
// username('shyamm');
// userslist([40,50,60]);
//   }
//   return (
//     <div>
//       <h3>VALUE OF NUM IS {num}<br/> VALUE OF USER IS {user} <br/> {users} </h3>
//       <button onClick={changenum}>CLICK</button>
//     </div>
//   )
// }

// export default App
//simple mini project
// import React, { useState } from 'react'
// const App = () => {
//   const[num,setnum]=useState(0);
//   function change(){
//     setnum(num+1);

//   }
//   function valchange(){
//     setnum(num-1);
//   }
//   function changes(){
//     setnum(num+5);
//   }
//   return (
//     <div className='gap'>
//       <button className='zero'>{num}</button>
//      <button onClick={change} >INCREASE</button>
//      <button onClick={valchange}>DECREASE</button>
//      <button onClick={changes}>INCREASE BY 5 </button>
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'
// const App = () => {
//   const[num,setnum]=useState(0);
//   // yahaa pehh consolee maii baad maii print hogaa matlab this iss asynchronouss sidhee changee kee baad nahi dih raga k
//   function change(){
//     console.log(num);
//     setnum(num+1);
//   console.log(num);
//   }
//   return (
//     <div>
//       <h2>{num}</h2>
//       <button onClick={change}>HEYYY CLICKK</button>
//     </div>
//   )
// }

// export default App
// import React, { useState } from 'react'

// const App = () => {
//   const[num,setnum]=useState(0);
//   function change(){
//     // no renderrr when same value is done repeatedly
//     setnum(0);
//     console.log(num)
//   }
//   return (
//     <div>
//       <h2>{num}</h2>
//       <button onClick={change}>CLICK MEEE </button>
//     </div>
//   )
// }

// export default App
// how to use react in objectsss -->> objects maii hamm direct ptint mahi kartee insteadd features se print karte haii 
// import React, { useState } from 'react'
// const App = () => {
//   const[num,setnum]=useState({user:'radhaa',age:'09'});
//   const[users,setusers]=useState([10,20,30]);
//   // agar arr , arr2 dono same memory seee reference le ragee thee tohh wohh iskee effect karenge 
// function change(){
//   // destructure meanss samee data but not same reference (for objects)
// const newnum={...num};
// console.log(num);
// newnum.user='aman';
// setnum(newnum);
// console.log(num);
// //  destructure meanss samee data but not same reference (for array)
// const newusers=[...users];
// newusers.push(80);
// setusers(newusers);
// console.log(newusers);
// }
//   return (
//     <div>
//      <h3>{num.user} {num.age}</h3>
//      <button onClick={change}>CLICKK</button> 
//     </div>
//   )
// }

// export default App

import React from 'react'

const App = () => {
  return (
    <div>
      
    </div>
  )
}

export default App



