import { useDispatch, useSelector } from "react-redux"
import { FaLocationArrow } from "react-icons/fa6"
import "./wishlist.css";
import { removeTowish } from "../../slicer/WishlistSlicer";
export default function Wishlist(){
  const wishlist = useSelector((state)=>state.wishlist.value)
  const dispatch=useDispatch()
  console.log(wishlist)
  return(
    <>
    <h1 style={{textAlign:"center",fontFamily:"fantasy",boxShadow:"0px 0px 10px  #368c7c", height:"40px"}}>Wishlist</h1>
    <div className="wishlistmaindiv">
      {
      wishlist.map((el)=>(
        <div className="wishlistdiv" >
          <img src={el.thumbnail} alt="img" className="wishlistimage" />
          <h2>{el.title}</h2>
          <div className="wishdetaildiv">
            <h3>Price : ₹{Math.round(el.price)}</h3>
            <h4><FaLocationArrow/> {el.location}</h4>
          </div>
          <button className="removewish" onClick={()=>{dispatch(removeTowish(el.id))}}>Remove from wishlist</button>

        </div>
      ))
      }
      
    </div>
    </>
  )
}