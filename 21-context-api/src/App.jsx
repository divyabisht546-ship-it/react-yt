import React from 'react'
import Navbar from './components/Navbar'
import Nav2 from './components/Nav2'
import Button from './components/Button'
// context switching api
//in this we have 3 parts:
//context (create karnaa),provider(sabko provide karna),usecontext(use karo data ko)
// jaisa browserrouter see hamm apne page maii routing kaa use kar sakte haii aisa hi kuch haii
const App = () => {
  return (
    <div>
      <Navbar/>
      <Button/>
    </div>
  )
}

export default App
