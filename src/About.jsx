
//Creating buttons for incrementation and decrementation
import {useEffect, useState} from "react";
function About(){
 var [counter,setCounter]=useState(0)
 useEffect(()=>{
   console.log("running...")
 })
 useEffect(()=>{
   console.log("loaded...")
 },[])
 useEffect(()=>{
   console.log("changed...")
 },[counter])
 return(
    <>
    <h2>Increment and Decrement</h2>
    <h2>count:{counter}</h2>
    <button onClick={()=>setCounter(counter+1)}>Increment</button>
    <button onClick={()=>setCounter(counter-1)}>Decrement</button>
    <button onClick={()=>setCounter(0)}>Reset</button>
    </>
 )
}
export default About;