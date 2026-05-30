function Hello(){

  let name="ajay shukla";
  let myname=()=>{
    return "janki tripathi";
  }
  return<div>
    <p style={{'backgroundColor': 'red'}}>Hello My Name is {name} and my love {myname()}</p>
  </div>
}


export default Hello;