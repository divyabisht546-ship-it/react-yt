import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Opacity } from 'lucide-react';
// hamnee yaha pagination seekhaa
// Pagination kya hota hai?
// Maan lo API se tumhe 100 images mil rahi hain.

// Agar tum saari 100 images ek saath show karogi, toh page bahut lamba ho jayega.

// Instead:
// - Page 1 → First 10 images
// - Page 2 → Next 10 images
// - Page 3 → Next 10 images
// - Page 4 → Next 10 images
// infinite scrolling hotii haii youtube maii jaha scroll karte jaoo data milta jaayegaa
const App = () => {
  const[userdata,setuserdata]=useState([]);
  // active:scale-95 isse hamme matlab sahi lagegaa yehh scale jaisa aayegaa andar bahar jaisa jaayegaa
  //p = padding, x = horizontal direction (left + right)
  //mb-3 m = margin, b = bottom.
  // active scakee iskaa matlab button apne scale kaa 95% hogaa shrink hogaa 
// py = padding, y = vertical direction (top + bottom).
// here we will use api lorem pixum
// we will use here axios for api call
// Axios is a popular open-source JavaScript library used to make HTTP requests from web browsers or Node.js environments.
// json kyaa haii basically json haii array of objects
// json->[{},{},{}]
//axios.get()	Data lena
//put,patch,delete,post
const getdata= async ()=>{
  // `` this is known as backtick yehh string maii hamm use karsakte haii matlab iskee andar bhi string likh sakte haii 
  const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=500`)
  setuserdata(response.data)
  console.log(response.data)

}
let printuserdata = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

if (userdata.length > 0) {
  printuserdata = userdata.map(function(elem, idx) {
    return (
      <div key={idx}>
        <a href={elem.url} target="_blank" rel="noreferrer">
          <div className="h-40 w-44 bg-white">
            <img
              className="h-full w-full object-cover"
              src={elem.download_url}
              alt=""
            />
          </div>
        </a>
      </div>
    );
  });
}
const[index,setindex]=useState(1)
useEffect(function(){
getdata()
},[index])
// now we want binaa iskee getdata binaa call kiyee kaisa kaerngee
//iskee ;iyee useeffect use hotaa haii 

  return (
  <>
    <div className='bg-black min-h-screen p-4 text-white'>
      <h1 className='fixed bg-red-500'>{index}</h1>
      <div className='flex flex-wrap gap-3'>
        {printuserdata}
      </div>
    </div>

    <div className='flex justify-center gap-6 items-center p-4'>
      <button 
      // isse yehh hogaa jaisa hii value 1 see kam huii button hide ho jaayegaa 
      // Opacity ka matlab hota hai kisi element ki transparency.
      style={{opacity: index==1? 0.5:1}}
      className='bg-amber-400 text-sm cursor-pointer active:scale-95 font-semibold'
      // hamarii value 1 see nichee naa jaaye uske liye if loop
      onClick={()=>{
        if(index>1){
setindex(index-1);
setuserdata([]);
        }
      }}>
        Prev
      </button>
<h3>Page{index}</h3>
      <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 font-semibold' onClick={()=>{
        setuserdata([])
setindex(index+1);
      }}>
        Next
      </button>
    </div>
  </>
);
};
export default App;
