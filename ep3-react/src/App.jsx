import './App.css'
import React, { Fragment } from 'react' 
let author="aadhil"
let isLogged=true;
function App() {
return (
<Fragment>
  <h1 style={{backgroundColor:"red",color:"white"}} >React jsx</h1>
  <label htmlFor="user">UserName:</label>
  <input id="user" type="text"/>
  <p>{author}</p>
  {
    isLogged && <p>welcome to our websites</p>
  }
</Fragment>,
<>
       <h1>Next Episode-Component</h1>
</>
);
}
export default App
