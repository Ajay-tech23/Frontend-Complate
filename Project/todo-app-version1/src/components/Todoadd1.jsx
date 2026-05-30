import Todoadd from "./Todoadd"


function Todoadd1({foodItems}){
  return<>
   {foodItems.map((item)=>(
    <Todoadd itemname={item.name} itemdate={item.dueDate}/>
   ))}
  </>
}

export default Todoadd1