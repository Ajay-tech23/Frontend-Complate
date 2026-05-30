import { useRef } from "react";
import { useDispatch } from "react-redux";

function Controll() {
  const inputElement = useRef();

  const dispatch = useDispatch();

  const handleincrement = () => {
    dispatch({ type: "INCREMENT" });
  };

  const handledicriment = () => {
    dispatch({ type: "DICREMENT" });
  };

  const handleadd = () => {
    dispatch({
      type: "ADD",
      payload: {
        num: inputElement.current.value,
      },
    });
    inputElement.current.value=""
  };

   const handlesub = () => {
    dispatch({
      type: "SUB",
      payload: {
        num: inputElement.current.value,
      },
    });
    inputElement.current.value=""
  };

  return (
    <>
      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" class="btn btn-primary" onClick={handleincrement}>
          +1
        </button>

        <button type="button" class="btn btn-success" onClick={handledicriment}>
          -1
        </button>
      </div>
      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center controll-row ">
        <input
          type="text"
          placeholder="Enter number"
          className="number-input"
          ref={inputElement}
        />

        <button type="button" class="btn btn-info" onClick={handleadd}>
          Add
        </button>

        <button type="button" class="btn btn-danger" onClick={handlesub}>
          Subtract
        </button>
      </div>
    </>
  );
}

export default Controll;
