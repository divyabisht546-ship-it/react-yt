import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Themecontext from './context/Themecontext.jsx'
// abb jab hamnee wrap kiyaa matlab app kaa parent haii themecontext
// hamm wrap kyu karr rahe haii taaki hamm datako ek saath sabko dikhaa paaye context apii jaisaaa
createRoot(document.getElementById('root')).render(
 <Themecontext>
  <App/>
 </Themecontext>
 
)
