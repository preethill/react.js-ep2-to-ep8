import React, { useState } from 'react'
import styled from 'styled-components'
const Button=styled.button`
width:150px;
height:50px;
background-color:blue;
color:white;
`  
const counterApp = () => {
  const[count, setCount] =useState(0)
  const[data,setData]=useState("Success")
  let message;
  let remainingClick=10-count
  function handleIncrease(){
    setCount((prevCount)=>prevCount+1)
  }
 if(count < 10){
  message=(
    <div>
      <h3>You clicked {count} times</h3>
      <p>Still {remainingClick} more times to reach a 10% discount</p>
    </div>
  )
 }
else if(count===10){
message= (
  <div>
  <h3>You clicked {count} times</h3>
  <p>you unlocked a 10% discount</p>
  </div>
)
 }else if(count<20){
  message=(
    <div>
    <h3>You clicked {count} times</h3>
    <p>You're on the way to get more rewards!keep click for 20%discount</p>
    </div>
  )
 }else{
  message=(
    <div>
      <h3>You clicked {count}times</h3>
      <p>You're reach a top rewards! you are a click Master</p>
    </div>
  )
 }
 let displayComp=()=>{
   switch(data){
    case "Loading" :return <LoadingComp/>
    break;
    case "Success" :return <SuccessComp/>
    break;
    case "Error" :return <ErrorComp/>
    break;
   }

 }

  return (
    <div>
      <h1>Click to Unlock Rewards😒🥹{count}</h1>
      <Button onClick={handleIncrease}>click me!</Button>
      {message}{
        count>=30 && <Button onClick={resetCount}>Reset Click</Button>
      }
      {displayComp()}
   {/*count>=10 ? (
        <p>You unlocked a 10% discount</p>
       ):(
       <p>click 10 times to unlock rewards</p>
      )}
      {
        count >= 20 && <p>you're a click master</p>
   }*/}
    </div>

  )
}

export default counterApp
function LoadingComp(){
  return(
    <h6>Loading(●'◡'●)...</h6>
  )
}
function SuccessComp(){
  return(
    <h6>Success❤️...</h6>
  )
}
function ErrorComp(){
  return(
    <h6>Error🥹...</h6>
  )
}
