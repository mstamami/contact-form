import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ContactFormApp from './contact_form_react.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ContactFormApp></ContactFormApp>
    </>
  )
}

export default App
