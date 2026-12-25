
import React from 'react'
// in react we don.t have inbuilt library for navigation
// Maan lo tum ek website bana rahi ho jisme 4 pages hain:
// 1. Home
// 2. About
// 3. Contact
// 4. Products
// Ab question hai ki jab user About par click kare, toh About page kaise open hoga?

// Yahin par React Router DOM ka use hota hai.
//React Router DOM ek library hai jo React application mein different pages ke beech navigation karne mein help karti hai.
// Declarative Routers
// BrowserRouter
// browser history maii store karta haii 
// main website -> sheriyans.com= /
// sheriyans.com/courses=/courses
// sheriyans.com/about=/about
// MemoryRouter -> memory router (memory maii store karta haii )
//https://reactrouter.com/api/declarative-routers/StaticRouter iskoo use karna for understanding ittt
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
// routes ekk container haii jiskee andar yehh sab rahegaa aur route haii jo hamara routes ke andar hogaa 
// iskii wajah see ham SPA -> bana paate haii matlab Single Page Application 
// kyunkii jaisa maii live server pehh /about likhaa toh about waala reload ho gayaa 
// URL badalne par sirf <Routes> wala hissa badalta hai, page reload nahi hota.
// path='/' element={<Home/> element matlab window open hone pehh kyaa dikhana haii 
// abb we dont wnat reloading jab hamm home see app maii jaye
// tohh uskee liye tum dekhoo yaha pehh navbar 
const App = () => {
  return (
    <div>
      <h2>This is header</h2>
    <Navbar/>
      {/* ismee shirff hamara routes wala section change hogaa uskee nichee yaa upar likhaa wala change nahi hogaa  */}
      <Routes>
       
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
    </div>
  )
}

export default App
