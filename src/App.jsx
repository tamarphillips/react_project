import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PersonalDetailsForm from './components/personalDetailsForm';
import School from './components/School'; 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PersonalDetailsForm />
      <School />  

    </>
  )
}

export default App
