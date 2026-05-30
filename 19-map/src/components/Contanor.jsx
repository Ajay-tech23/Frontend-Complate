import styles from "./Contanor.module.css"


function Contanor({children}){
  return <div className={styles.contatnor}>{children}</div>
}

export default Contanor