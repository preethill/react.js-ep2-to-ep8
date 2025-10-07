import React from 'react'
import styled from 'styled-components'
import CounterApp from './CounterApp';

let Button=styled.button
`
background-color:blue;
color:white;
width:100px;
height:50px;`
let NewButton=styled(Button)
`
background-color:red;
box-shadow:10px 10px 10px black;
`
const Content=()=>{
let headingStyle={
  backgroundColor:"red",
  color:"white",
  boxShadow:"10px 10px 5px black"
}
let  user="preethi";
function printSomething(e){
 // console.log(e.target.innerText);
 // console.log("hello");
  user="aadhil"
  console.log(user);
}
function printSomething1(){
 //console.log(event.target.innerText)
//console.log("hello thangam");
  user="parameswari"
  console.log(user);
}
return (
    <main>
      <h1 style={headingStyle}>main content-{user}</h1>
      <Button onClick={printSomething}>click Me!</Button>
      <NewButton onClick={(e)=>{printSomething1(e)}}>duplicate</NewButton>
      <CounterApp />
    </main>
)
};
export default Content

