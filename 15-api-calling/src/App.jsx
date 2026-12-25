
// API acts as a middleman between frontend and backend 
// 2 method- fetch and axios
//fetch -> fetch (browser mein pehle se hota hai)
//Ab await ki wajah se Promise pending nahi dikhega, balki Response object print hoga,
// const App = () => {
//  const getdata= async ()=>{
//   const response=await fetch('https://jsonplaceholder.typicode.com/posts/1')
//   console.log(response)
//  }
 //Isme fetch se API call to ho rahi hai, lekin console mein data nahi, Promise {<pending>} dikhega.

//Kyun? Server se jawab aane mein time lagta hai. fetch turant ek Promise de deta hai, matlab "data baad mein dunga". Aapka console.log data aane se pehle hi chal jata hai.
//export default App
//  axios api
import React from 'react'
import axios from 'axios'
import { useState } from 'react';
const App = () => {
  const getdata= async()=>{
  const response=await axios.get('https://picsum.photos/v2/list');
setdata(response.data)
}
const[data,setdata]=useState([]);
  return (
    <div>
      <button onClick={getdata}>getdata</button>
      <div>
        {/* yehh hamara jitnee 30 item haii utne baar call hogaa yehh 
         */}
        {data.map(function(elem,idx){
          return <h3>HELLO {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App

