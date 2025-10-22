import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment,incrementByAmount,decrementByAmount } from "./slice/counterSlice";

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

  const incrementThree = ()=> {
    dispatch(incrementByAmount())
  }

   const decrementfour = ()=> {
    dispatch(decrementByAmount())
  }

  return (
    <>
      <h1>count : {rakib}</h1>
      <button onClick={incrementOne}>increment</button>
      <button onClick={decrementTwo}>decrement</button>
      <br />
      <button onClick={incrementThree}>increment +5</button>
      <button onClick={decrementfour}>increment -5</button>
    </>
  );
}

export default App;
