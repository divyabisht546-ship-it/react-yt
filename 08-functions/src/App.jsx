  // <button onClick={btnclicked}>change user</button>
  // yehh likhne see basically jabb hamm click karenge tab hi woh chalegaa
  // but kabhi bhiii aisa mat likhnaa onDoubleClick={btnclicked()} () yehh lagne kee baad woh khud hi ho jaayega bina yehh dekhee clicked huaa nbhii ki nahii
  // function koo ham reuse karsakte haii
  // placeholder kee liye input onChange= yehh function tab chalega jab user print kar raha haii 
  // <input onChange={function(elem){
  // console.log(elem) yaha pehh dhyaan see dekhooo function(elem){} dekhoo yaha function pehh theek se karoo
  // elem.target.value yehh mujhe actual value degaa yaha kii
  //like this
// App.jsx:22 ra
// App.jsx:22 rad
// App.jsx:22 radh
// App.jsx:22 radha
{/* <input onChange={function(elem){
  console.log(elem.target.value)
}}
type="text"  placeholder='enter name'/>
      <button onClick={btnclicked}>change user</button>
      {/* ew can also makee arrow function ()=>{} aisa */}
      {/* <button onClick={()=>{
        console.log("you exploredddd.....finally")
      }}>EXPLORE IT</button> */} 
      {/* now if we wishh tohh calll ittt */}


import React from 'react'
// function -> button clicked
const App = () => {
  // hamnee function banaya buttonclicked naam see
  // function btnclicked(){
  //   console.log('button is clicked');
  // }
  // function mouseenter(){
  //   console.log('mouse is entered');
  // }
  // // value recieve yaha pehh hogiii 
  // function inputchanging(val){
  //   console.log(val);
  // }

   {/* //  <input  */}
    {/* //   onChange={function(elem){ */}
    {/* //     // function koo abb maii function ke andar likhne see call kar sakti huuu 
    //     inputchanging(elem.target.value); 
    //   }}
    //   type="text" placeholder='enter name'/> */}
    // div.page1 likhne see sidhee yehh aajayegaa
    // yehh tabb jab mouseclick nahi chal raha haii  <div className="page1"></div>
    // DevTools के ऊपर-बाईं तरफ "Toggle device toolbar" का icon है (inspect icon के बगल वाला, फोन/टैबलेट जैसा)। उस पर click करके device mode बंद कर दीजिए। फिर mouse normal arrow बन जाएगा और onMouseMove हर movement पर clientX देगा।
    // Positive (> 0): neeche ki taraf scroll (page down)
// Negative (< 0): upar ki taraf scroll (page up)
{/* <div className="page1"></div>
<div className="page2"></div>
<div className="page3"></div> */}
{/* <div onWheel={(elem)=>{
      pageScrolling(elem.deltaY);
    }}> */}
    // const pageScrolling=(elem)=>{
    //   if(elem>0){
    //     console.log("seedha scrolling");
    //   }
    //   else {console.log("ulta scrolling");}
    // }
    
  return (
    
{/* <div onMouseMove={(elem)=>{
  console.log(elem.clientY)
}}className='box'></div> */}


    </div>
    
  )
}

export default App
