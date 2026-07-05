import { Link } from "react-router-dom";
import "./Navbaar.css";
import hotel from "./hotel2.png";
import { useNavigate } from "react-router-dom";
import {useSelector} from 'react-redux'
export default function Navbaar(){
  const navigate = useNavigate();
  const data = useSelector((state)=>{state.wishlist})
  console.log(data)

  return(
    <div className="navbaardiv">
      <img src={hotel} onClick={()=>{navigate("/")}}></img>
      <input className="searchbox" type="search" value="search"/>
      <div className="links">
        <div className="link"><Link to="/First">ALL hotels</Link></div>
        <div className="link"><Link to="/wishlist">Wishlist</Link></div>
        <div className="link"> <Link to="/contact">Contact</Link></div>
        
      </div>
    </div>
  )
}