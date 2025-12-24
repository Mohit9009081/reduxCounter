import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "./counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  console.log(count)
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center gap-6">
        <h2 className="text-2xl font-semibold text-gray-700">
          Counter
        </h2>

        <div className="flex items-center gap-6">
          <button
            onClick={() => dispatch(decrement())}
            className="w-12 h-12 flex items-center justify-center text-2xl font-bold bg-red-500 text-white rounded-lg hover:bg-red-600 active:scale-95 transition"
          >
            −
          </button>

          <span className="text-4xl font-bold text-gray-800 w-16 text-center">
            {count}
          </span>

          <button
            onClick={() => dispatch(increment())}
            className="w-12 h-12 flex items-center justify-center text-2xl font-bold bg-green-500 text-white rounded-lg hover:bg-green-600 active:scale-95 transition"
          >
            +
          </button>

         
        </div>
      </div>
    </div>
  );
};

export default Counter;