import { useContext } from "react"
import { ThemeDataContext } from "../context/Themecontext"


const Nav2 = () => {
  const [theme,settheme]=useContext(ThemeDataContext);
  
  return (
    <div className='nav2'>
      <h4>HOME</h4>
      <h4>ABOUT</h4>
      <h4>CONTACT</h4>
      <h4>{theme}</h4>
    </div>
  )
}

export default Nav2
