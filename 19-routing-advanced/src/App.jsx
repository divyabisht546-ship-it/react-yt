import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/footer'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Product from './components/pages/Product'
import Men from './components/pages/Men'
import Women from './components/pages/Women'
import {Route, Routes} from 'react-router-dom'
import Notfound from './components/pages/Notfound'
import Courses from './components/pages/Courses'
import Coursedetail from './components/pages/Coursedetail'
// to import router wrute on terminal npm install react-router-dom
// dhyaan doo yehh chalane kee liye yaad see dekhoo browserrouter sahi see kiyee haii main maii
// we cant write two div
const App = () => {
  return (
    <div className='h-screen items-center text-white  bg-black'>
      <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/courses' element={<Courses/>}/>

{/* ismee yehh haii dynamic routing matlab maii koii sa bhii page kholuu yehh hamesha coursedetail kholegaa  */}
{/* agar tumm ismee kuch aur likhtee tohh kuch aur khultaa /:courseid console maii course id detaa  */}
      <Route path='/courses/:courseid' element={<Coursedetail/>}/>
      {/* best tareekaa for nested routingg kaa  */}
      <Route path='/product' element={<Product/>}>
      <Route path='men' element={<Men/>}/>
      <Route path='women' element={<Women/>}/>
      </Route>
      {/*NOTT FOUND PAGEE- (*)*/}
      {/* dekhoo agartumm aisi kuch cheej likjte / kee baad jo exist nahi kartii for example /contact 
      tohh tabb yehh waala page chalegaa */}
      <Route path='*' element={<Notfound/>}/>
     </Routes>
      <Footer/>
    </div>
  )
}

export default App