import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from 'react-router-dom'
import App from './App.jsx'
// parent off app.jsx browser router
createRoot(document.getElementById('root')).render(
  // wrap the app by browser router
<BrowserRouter>
  <App/>
  </BrowserRouter>
)
