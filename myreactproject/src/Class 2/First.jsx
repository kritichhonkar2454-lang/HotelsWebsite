// import { useState } from "react"
import { useEffect, useState } from "react"
import "./Hotel.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToWish } from "../slicer/WishlistSlicer";





export default function HandleHotel(){
  let[current,setCurrent]=useState(0);
  let [totalCount,setTotalCount]=useState(0)
  let [print,setprint]=useState(0)

  let pagesize=33
  let url=`https://demohotelsapi.pythonanywhere.com/hotels?limit=${pagesize}&skip=${pagesize*current}`
  let[data,setdata]=useState([]);
  async function DataFetch(){
    let res=await fetch(url)
    let hoteldata=await res.json()
    // console.log(hoteldata.data)
     setTotalCount(hoteldata.count)
    setdata(hoteldata.data);
  }
  useEffect(()=>{DataFetch()},[current])
  console.log(data);
  console.log(totalCount)
  let no_of_pages=Math.ceil(totalCount/pagesize)
  // let start=current*pagesize
  // let end=start+pagesize
  

    return(
      <>
      <div>{
        data.map((el)=>(
          <Product all={el} id={el.id} name={el.name} thumbnail={el.thumbnail} des={el.description} location={el.location} rating={el.rating} price={el.price}/>

        ))
        }

      </div>
      <div className="pagination">
        <button onClick={()=>{setCurrent(current-1)}} className="buttondiv"> privious</button>
        {
          
        [...Array(2).keys()].map((el)=>(
        
          <button disabled={el+print<0 || el+print>15} onClick={()=>{
            setCurrent(el+print)
           
            if(el==0 || el+print==15){
               
              setprint(print-1)}
            else{
              
              setprint(print+1)
            }
          }} className="buttondiv">{el+print+1}</button>
        )
        
       

        )}
        {print<14 && (
        <>
        <span className="buttondiv">.......</span>
        <button onClick={()=>{setCurrent(no_of_pages-1)}}className="buttondiv">{no_of_pages}</button>
        </>)}
        <button onClick={()=>{setCurrent(current+1)}}className="buttondiv">next</button> 
      </div>
      
      </>
    )
    
  }
export function Product({all,id,name,thumbnail,des,location,rating,price}){
  const navigate = useNavigate();

  function todetail(id){
    navigate(`/Hoteldetail/${id}`)


  }
  let dispatch = useDispatch()
  return(
    <div className="maindiv">
      <div onClick={()=>{todetail(id)}}>
        <img src={thumbnail} style={{height: "300px", width:"400px"}}></img>

      </div>
      <div className="detaildiv"> 
        <h2 onClick={()=>{todetail(id)}}>{name}</h2>
        <p onClick={()=>{todetail(id)}}>{des.slice(0,200)}...</p>
        <div>
          <p>location: {location}</p>
          <p>Rating: {rating}</p>

        </div>
        <div>
          <h3>Price: {price}</h3>

        </div>
        <div className="wishlist"><button onClick={()=>dispatch(addToWish(all))
        }>Add to wishlist</button></div>
      </div>
    </div>
    )

  }
 
    
  
 

