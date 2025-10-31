import { useState } from "react"


  const Form  = () =>{

  const [phone, setPhone] = useState("")
  const [email, setemail] = useState("")

  const handleInputChangePhone = (e) => {
        setPhone(e.target.value)
    }

    const handleInputChangeEmail = (e) => {
        setemail(e.target.value)
    }


 return (
    <>
      <h1>hello user</h1>
     <input type="phone" placeholder="Enter phone" value={phone} onChange={handleInputChangePhone}/> 
     <input type="email" placeholder="Enter email" value={email} onChange={handleInputChangeEmail}/> 
     <h5> your phone is: {phone} your email is: {email}</h5>

    </>
  )

}

export default Form

