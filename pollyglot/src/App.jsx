import { useState } from 'react'
import Cover from "./Cover.jsx"
import Card from "./Card.jsx"
import './App.css'

function App() {

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-[#EAF4FE]">
      <Cover />
      <Card />
    </div>
  )
}

export default App
