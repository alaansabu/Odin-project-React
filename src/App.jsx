import React, {useState} from 'react'
import './App.css'
function App() {

let [count,Setcount] = useState(0)

let incriment = ()=>{

Setcount(count+1)

}

let Decrement = ()=>{

Setcount(count-1)

}

let background = "white"

if(count == 0 || count<0){
  background = "red"
}
if(count>10){
background ="white"
}
if(count<10 && count >0){
  background = "blue"
}

  return (
 <div className='Container' style={{
  textAlign:'center',
  background:background,
  color:"black"

 }}>
  <h1>Mood based counter</h1>



  <button className='btn' onClick={incriment}>increment</button>
  <p>{count}</p>
  <button className='btn' onClick={Decrement}>Decrement</button>
 </div>
  )
}

export default App
