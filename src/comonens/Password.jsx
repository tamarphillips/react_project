
import { useState } from "react"

const Password =()=>{


 const [password,setPassword]=useState("")
 
 const handleInputChangePassword = (e) => {
    setPassword(e.target.value)
 }

  const length = password.length;

  return(
     <>

     <h1>hello user</h1>
     <input type="password" placeholder="here enter your password" value={password} onChange={handleInputChangePassword}/> 
     {length < 6 ? (<h5>Easy Password</h5>) : length < 10 ? (<h5>Medium Password</h5>):(<h5>Strong Password</h5>)}  

    </>
 )
}
export default Password