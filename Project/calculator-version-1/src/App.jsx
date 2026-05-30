import { useState } from "react";
import styles from "./App.module.css"
import Buttoncalculator from "./components/Buttoncalculator";
import Display from "./components/Disply";

function App(){
  const[calval,setcalval]=useState("");
  const onButtonclick=(buttonText)=>{
    if(buttonText=='C'){
       setcalval("");
    }
    else if(buttonText=='='){
       const result=eval(calval);
       setcalval(result);
    }else{
      const newDisplyvalue=calval+buttonText;
      setcalval(newDisplyvalue);
    }
  }
  return<>
  <div className={styles.calculator}>
    <Display calval={calval}/>
    <Buttoncalculator onButtonclick={onButtonclick}/>
  </div>
  </>
}

export default App;