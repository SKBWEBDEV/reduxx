import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment } from "./slice/counterSlice";

function App() {
  const rakib = useSelector((state) => state.sakib.value);
  console.log(rakib);
  const dispatch = useDispatch ()

  const incrementOne = ()=> {
    dispatch(increment())
  }
  const decrementTwo = ()=> {
    dispatch(decrement())
  }

  return (
    <>
      <h1>count : {rakib}</h1>
      <button onClick={incrementOne}>increment</button>
      <button onClick={decrementTwo}>decrement</button>
    </>
  );
}

export default App;
