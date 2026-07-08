import { useState } from "react";
import "./Home.css";
import hotel1 from "./hotel3.png";
export default function Home(){
  const [click,setclick]=useState(false)
  const [guest,setguest]=useState(1)
  const [room,setroom]=useState([{guest:1}])
  const [addroom,setaddroom]=useState(false)
  const [addroombox,setaddroombox]=useState([])
  const [countroom,setcountroom]=useState(1)
  const [countguest,setcountguest]=useState(1)
  const lastRoom = addroombox[addroombox.length - 1];
  return(
    <>
    <div className="main">
      <div className="detail">
        <h1>Stay Finder</h1>
        <h2>here you will find all the hotels according to your convenince</h2>
      </div>
      <div className="bookdiv">
        <div className="inputbox">
        <div >
          <input  type="text"
            placeholder="Check In"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
            className="inputbutton"/>
          <input 
           type="text"
              placeholder="Check Out"
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => {
                if (!e.target.value) e.target.type = "text";
              }}
              className="inputbutton"/>
          <input type="text" placeholder="Location" className="inputbutton"/>
        </div>
        <div >
          <div >
            <button className="inputbutton" type="text" placeholder="Guest and Room" onClick={()=>{
            if(addroombox < 1){
              setclick(!click)
              setaddroombox([...addroombox,{guest:1},]),setaddroom(true)
            }
            else {
              setclick(!click)
            }
            }}>{countroom} Room,{countguest} Guest</button>
          {click && <div  >
            <div style={{display:"flex"}} className="guestdiv">
              <h3> Rooms </h3>
              <h3>Guests</h3>
            </div>
            
           {addroom && addroombox.map((item, index) => (
                <div className="guestdiv"
                key={index}
                >
                <h3>Room {index+1}</h3>
                <div className="guestincrease"> 
              <button className="plusMinusbutton" disabled={(addroombox[index].guest)<2}onClick={()=>{
                const updateroom=[...addroombox]
                setcountguest(countguest-1),
                updateroom[index].guest=updateroom[index].guest-1
                
              } }>-</button>
              <h3>{item.guest}</h3>
              <button className="plusMinusbutton" disabled={(addroombox[index].guest)>3}onClick={()=>{
              
                const updateroom=[...addroombox]
                updateroom[index].guest++
                setcountguest(countguest+1)
                setaddroombox(updateroom)

              
                
              }}>+</button>
              </div> 
              </div>
              ))}
           <div className="guestdiv">
              <button className="deleteaddbutton" disabled={countroom<2} onClick={
                ()=>{
                  setcountroom(countroom-1)
                  setcountguest(countguest-(lastRoom.guest))
                  setaddroombox(addroombox.slice(0, -1))}
                  
                
              }>Delete Room</button>
              
              <button className="deleteaddbutton" onClick={()=>{setaddroombox([...addroombox,{guest:1},]),setaddroom(true),setcountroom(countroom+1),setcountguest(countguest+1)
              
            
            }}disabled={countroom>5}>Add Room</button>
              
            </div>
            
           </div>}
            

          </div>
         
        </div> 
        <div>
          <button id="submit" className="inputbutton">Search </button> 
        </div>
         
        </div>
        </div>
       
      </div>
       <div className="header"></div>
       
    
    
      
   
    </>
  )
}