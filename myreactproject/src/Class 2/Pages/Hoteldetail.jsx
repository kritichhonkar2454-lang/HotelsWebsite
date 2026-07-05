import { useParams } from "react-router-dom"

export default function Hoteldetail(){
  const {id} =useParams()
  return(
    <>
    <h1>hotel Id : {id}</h1>
    </>
  )
}