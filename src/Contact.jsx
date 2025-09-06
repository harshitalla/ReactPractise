import {useState} from "react";
function Contact(){
 var [username,setUsername]=useState("");
 return(
    <>
    <h1>Forms Username</h1>
    <input type="text" onChange={(e)=>setUsername(e.target.value)} value={username}/>
    <h2>entered data:{username}</h2>
    </>
 )
}
export default Contact;