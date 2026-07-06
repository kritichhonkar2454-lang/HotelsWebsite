import { Link } from "react-router-dom";
import "./Navbaar.css";
import hotel from "./hotel2.png";
import { useNavigate } from "react-router-dom";
import {useSelector} from 'react-redux'
export default function Navbaar(){
  const navigate = useNavigate();
  const data = useSelector((state)=>state.wishlist.value)
  console.log(data)

  return(
    <div className="navbaardiv">
      <img src={hotel} onClick={()=>{navigate("/")}}></img>
      <input className="searchbox" type="search" placeholder="search"/>
      <div className="links">
        <div className="link"><Link to="/First">ALL hotels</Link></div>
        <div className="link"><Link to="/wishlist">Wishlist <span style={{backgroundColor:"white", padding:"4px",borderRadius:"40px",color:"black",marginLeft:"5px"}}>{data.length}</span></Link></div>
        <div className="link"> <Link to="/contact">Contact</Link></div>
        
      </div>
    </div>
  )
}