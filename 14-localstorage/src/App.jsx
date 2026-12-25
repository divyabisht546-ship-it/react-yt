import React from 'react'
// session storage kyaa haii 
// Session Storage browser ki ek storage facility hai, jisme hum data temporarily store kar sakte hain
// local storage bhii ekk storage facility haii ismee data  permanently save karta haii jab tak user ya application usse manually delete na kare
// waha pehh jaha console haii wahi pehh jaaoo apllication maii ->abb tumhe storage dikh  jaayegaa 
const App = () => {
  // localStorage clear karne ke liye -> localStorage.clear()
  // sessionStorage clear karne ke liye -> sessionStorage.clear()
  // data key-value pair mein store hota hai
  // item set karne ke liye -> localStorage.setItem(key, value)
  // yahan key 'user' hai aur value 'Divya'
  // 4 main function haii 
  // setitem,getitem,clear,removeitem
  localStorage.setItem('age','18');
  const user = localStorage.getItem('user')
const age=localStorage.getItem('age');
  console.log(user,age)
  // abb main haii object koo kaisa store karre kyunkii hamme hamesha value stringkee form maii deni hoti
  // haii store karne kee liyee
 localStorage.removeItem('user')
 const users ={
  username:'radha',
  age:9,city:'bhopal'
 }
 const getdatafunction=()=>{
const response=fetch('')
 }
//  localStorage.setItem('users',users) iise aisa aayegaa users	[object Object] not good 
// soo we stored here
localStorage.setItem('users',JSON.stringify(users));
// isse aisa kuch aayegaa -> users  username:'radha',age:9,city:'bhopal'
// const ans=localStorage.getItem('users');
// agar mujhe wapas karna haii object see
const ans=JSON.parse(localStorage.getItem('users'));
console.log(ans);
  return (
    <div>
      <button onClick={hetdta}></button>
      <div> 
        {}
      </div>
    </div>
  )
}

export default App