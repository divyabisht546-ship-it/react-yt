import React from 'react'
import Card from './components/Card'
// hamm log props kaa use karega same component but with differnent data kee liye
const App = () => {
  return (
    // yaha peeh div is a tag classname ek attribute haii jiski balue hamne dii parent
    <div className='parent'>
      {/* yehh ham baar baar copy-paste karre isse achaa card maii dalo sab
      <div className="card">
        <h1>hello</h1>
        <img src="https://images.unsplash.com/photo-1794246561495-d69e5d7d5668?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"></img>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        <button>View Profile</button> */}

        {/* agar mujhe card kee andar kaa data change karna haii so we use here mechanism called props drilling */}
        {/* data hameshaa upar ->neeche koo jaayenga jaisa yaha pehh parent see card ko bhej sakte haii */}

{/* yaha pehh name ekk property haii jiski value haii aman */}
{/* iff we paas any nuber,array or variable soo we pass it in a {} curly brackets form */}
        <Card user='Ram' age={45} />
        <Card user='Shyam' age={31}/>
      </div>
    )
}

export default App




