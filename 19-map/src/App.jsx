import { useState } from "react";
import Contanor from "./components/Contanor";
import Fooditem from "./components/fooditem";
import Inputbox from "./components/inputbox";


function App() {

  let fooditem=["Mango","Banana","Orange","Dry-fruit","Pineapple"]
  const [getinput,setinput]=useState("this is inputbox change this ");
  
  const handleonchange=(event)=>{
     console.log(event.target.value);
     setinput(event.target.value);
  }
  /*if(fooditem1.length==0){
    return <h1>fooditem1 is empty </h1>
  }*/

  return (
    <>
    <Contanor>
      <h1>Helthy Food</h1>
       <Inputbox handleonchange={handleonchange}/>
       <p>{getinput}</p>
       <Fooditem item5={fooditem}/>
    </Contanor>
     <Contanor>
      <p>Helthy food is very important to ours life . they makes body helthy</p>
     </Contanor>
    </>
  );
}
export default App;
