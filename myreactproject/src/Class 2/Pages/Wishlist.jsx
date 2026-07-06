import { useSelector } from "react-redux"
import { FaLocationArrow } from "react-icons/fa6"
import "./wishlist.css";
export default function Wishlist(){
  const wishlist = useSelector((state)=>state.wishlist.value)
  console.log(wishlist)
  return(
    <>
    <h1 style={{textAlign:"center",fontFamily:"fantasy"}}>Wishlist</h1>
    <div className="wishlistmaindiv">
      {
      wishlist.map((el)=>(
        <div className="wishlistdiv" >
          <img src={el.thumbnail} alt="img" className="wishlistimage" />
          <h2>{el.title}</h2>
          <div className="wishdetaildiv">
            <h3>Price : ₹{el.price}</h3>
            <h4><FaLocationArrow/> {el.location}</h4>
          </div>
          <button className="removewish">Remove from wishlist</button>

        </div>
      ))
      }
      
    </div>
    </>
  )
}