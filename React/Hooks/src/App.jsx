import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
let [counter ,setCounter] = useState(5)
const increase=()=>{
setCounter(counter+1);
}


  return (
    <>
    <h1> Akash jain with chai and code </h1>       
    <h1> Counter value : {counter} </h1>
    <button onClick={increase} >Add value </button>
    <br/>
    {/* <button onClick={decrease}>decrease value </button> */}

    </>
  )
}

export default App
