import { useSelector } from "react-redux"

export default function Wishlist(){
  const wishlist=useSelector((state)=>state.wishlist)
  console.log(wishlist)
  return(
    <>
    <h1>Wishlist</h1>
    </>
  )
}