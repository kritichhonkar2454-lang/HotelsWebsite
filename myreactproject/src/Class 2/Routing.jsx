import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Navbaar from './Pages/Navbaar'
import Home from './Pages/Home'
import Wishlist from './Pages/Wishlist'
import Contact from './Pages/Contact'
import HandleHotel from './First'
import Hoteldetail from './Pages/Hoteldetail'
export default function Routing(){
  return(
    <>
    <BrowserRouter>
    <Navbaar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Wishlist' element={<Wishlist/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/First' element={<HandleHotel/>}/>
      <Route path='/Hoteldetail/:id' element={<Hoteldetail/>}/> 
      <Route path='*'></Route>     
    </Routes>
    </BrowserRouter>
    </>
  )
}