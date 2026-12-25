import React ,{useState}from 'react'
import Navbar from './components/Navbar'
// dekhoo yaha hamm karengee hamm hamesha data parent->child bhejte haii
// lekin ham data bhej sakte haii child->parent by thiss
const App = () => {
  const[theme,settheme]=useState('light')
  return (
    <div>
    <h1>Theme is {theme}</h1>
    <Navbar theme={theme} settheme={settheme}/>
    </div>
  )
}

export default App
