import styles from "./fooditem.module.css"

function Fooditem({item5}){
  
  const Handlebuybuttobclicked=(event)=>{
    console.log(event)
    console.log(`${item} Was Clicked`);
  }
  return <>
   <ul className="list-group">
        {item5.map((item)=>(
          <li key={item} className= "list-group-item">
            <span className={styles["kg-spam"]}>{item}</span>
             <button type="button" className={`${styles.button} btn btn-primary`} 
              onClick={(event)=>Handlebuybuttobclicked(event)}
             >BUY</button>
          </li>
        ))}
      </ul>
  
  </>
}

export default Fooditem