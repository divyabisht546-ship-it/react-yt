import React, { useEffect, useState } from 'react'
// useefeect hamme help karta haii side by side multiple cheeje karne maii help
// matlab hamara main truck bhii chalte rahegaa uskee side by side hamm process chalate haii
// ham nahi chahte kii mujhe har baar yehh random value dikhee website kee saath bhii hamme truck maii kaam nahi karana balkii aur cheej koo sideways se chalana haii 
// yaha peeh truck main react haii 
const App = () => {
  // yehh side by side chalayegaa  
  // case1 -> jab useeffect chalte haii -> state change honee pehh hamari value change hogii
  const[num,setnum]=useState(0)
  const[num2,setnum2]=useState(100)
  // agar hamm yaha pehh depenedency array kaa use karenge tohh yeh shirf ek baar chanlegaa dependency array -[]
// useEffect(function(){
//   console.log('use effect is running.....');
// },[])
// [num2] agar dependent maii aisa rakha tohh shirff num2 kee change hone pehh hi change hogaa useeffecte
// useffect tab bhi kaam aayegaa maanloo uss website maii 30 logg haii aurr hamme shirf 10 logo ka data api kee through call karna haii wahaah pehh iskaa use hogaa
useEffect(function(){
  console.log('useeffect in first nums')
},[num])
useEffect(function(){
console.log('useeffect is second nums');
},[num2])

  return (
    <div>
      <h1> num = {num}</h1>
      <h1>num2 ={num2}</h1>
      <button onClick={()=>{
        // agar hamm aisa likhenge yeh infine badhegaa isse kehte haii mountic setnum(num+1);
        setnum(num+1)}} onDoubleClick={()=>{
          setnum2(num2+10);
        }}>CLICK</button>
      app
    </div>
  )
}

export default App
