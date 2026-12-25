import React from 'react'
// yaha pehh parent maii setkardoo aur phirr ismee props
const Navbar = (props) => {
  function changetheme(){
    props.settheme('dark');
  }
  return (
    <div>
      <button onClick={changetheme}>Change theme</button>
    </div>
  )
}

export default Navbar
