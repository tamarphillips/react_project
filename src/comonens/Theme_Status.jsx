import { useState } from "react"

  const Theme_Status   = () =>{

  const [theme,setTheme]=useState("dark")
   
    const handleInc = () => {
     setTheme(theme === "dark" ? "light" : "dark")
    }
       
  return (
    <>
      <h1></h1>
      <button onClick={handleInc}>change status</button>
      <h5>My status is: {theme}</h5>
    </>
  )
}
export default Theme_Status


