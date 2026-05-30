import styles from "./Disply.module.css"

function Display({calval}){
  return<>
     <input type="text" 
      className={styles.display}
      value={calval}
      readOnly
    />
  
  
  </>
}

export default Display