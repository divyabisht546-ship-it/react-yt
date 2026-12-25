import React, { createContext, useState } from 'react'
// maii chahtii huu kii  mera data pahuch jaaye sabkoo easilyy toh maii wrap karungii iskoo app see
// export karoo taaki koi bhii use karle iskoo

//context create+export
//named export
export const ThemeDataContext=createContext();
// abb agar mujhe yehh theme use karna haii nav2 ke andar 

const Themecontext = (props) => {
  const [theme,settheme]=useState('light')
  return (
    <div>
      {/* here we provide the themecontextdata  */}
    <ThemeDataContext.Provider value={[theme,settheme]}>
      {props.children}
    </ThemeDataContext.Provider>
    </div>
  )
}

export default Themecontext
