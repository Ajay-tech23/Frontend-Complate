import Heading from "./components/Heading";
import Todoadd1 from "./components/Todoadd1";
import Todoitem from "./components/Todoitem"


function App() {

  const foodItem=[
    {
          name:"Milk",
          dueDate:"12-40-2003",
    },
    {
          name:"Orange",
          dueDate:"13-90-2009",
    },
    {
          name:"book movie tickets",
          dueDate:"right now",
    }
  ]
  return (
    <center class="todo-contanor">
      <Heading></Heading>
      <div class="container text-center">
        <Todoitem></Todoitem>
        <div className="add-contanor">
        <Todoadd1 foodItems={foodItem}></Todoadd1>
        </div>
      </div>
    </center>
  );
}

export default App;
