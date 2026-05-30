import styles from "./Buttoncalculator.module.css"

function Buttoncalculator({onButtonclick}) {
  const buttonname=['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];
  return (
    <>
      <div className={styles.buttonContanor}>
        {buttonname.map((item)=>(
           <button 
           className={styles.button} 
           onClick={()=>onButtonclick(item)}>
            {item}</button>
        ))}
      </div>
    </>
  );
}

export default Buttoncalculator;
