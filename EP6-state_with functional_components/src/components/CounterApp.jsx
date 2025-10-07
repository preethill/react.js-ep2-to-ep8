import React, { useState } from 'react'

const counterApp = () => {
  //let count=0
  let arr1=[1,()=>{}]
  let [a,b]=arr1;
  let[count, setCount] =useState(0)
  function returnState(){
    console.log(100);
    return 100;
  }
  let [sample,setSample]=useState(()=>{returnState()})
  function handleIncrease(){
    //count+==3
    setCount((prevCount)=>prevCount+1)
     setCount((prevCount)=>prevCount+1)
      setCount((prevCount)=>prevCount+1)
   // console.log(count);
  }
      function handleDecrease(){
      
    setCount((prevCount)=>prevCount-1)
     setCount((prevCount)=>prevCount-1)
      setCount((prevCount)=>prevCount-1)
  //  console.log(count);
  }
  return (
    <div>
      <h1>counter Application-{count}-{sample}</h1>
      <button onClick={handleIncrease}>Increase</button>
       <button onClick={handleDecrease}>Decrease</button>
    </div>

  )
}

export default counterApp