import {useSelector} from "react-redux"



function Displaycounter() {
  const {counterval}=useSelector(store=>store.counter);
  return (
    <>
      <p class="lead mb-4">
        Counter Current value: {counterval}
      </p>
    </>
  );
}

export default Displaycounter;
