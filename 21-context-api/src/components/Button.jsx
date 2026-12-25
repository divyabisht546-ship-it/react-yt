import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'
// noww yaha pehh bhii hamm use karsakte haii context see theme koo just use usecontext

const Button = () => {
    const[theme,settheme]=useContext(ThemeDataContext)
  return (
    <div>
      <button onClick={()=>{
       settheme('dark');
      }}>change theme {theme}</button>
    </div>
  )
}

export default Button
