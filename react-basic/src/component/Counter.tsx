//  import { Dispatch,useState } from "react";
// const Counter = () => {
//     const [count, setCount] = useState(0);
//     const handleDecrement=()=>{
//         setCount(count-1);
//     }
//     const handleIncrement=()=>{
//         setCount(count + 1);
//     }
//     const handleResetCounter=()=>{
//         setCount(0)
//     }

//     return (
//         <div style={{
//             display : "flex",
//             gap : "10px",
//         }}>
//             <button onClick={handleDecrement}>Kurang</button>
//             <p>{count}</p>
//             <button onClick={handleIncrement}>Tambah</button>
//             <button onClick={handleResetCounter}>Reset</button>
//         </div>
//     )
// }

import type { Dispatch, SetStateAction } from "react";

type CounterProps = {
  value: number;
  setValue: Dispatch<SetStateAction<number>>;
};

export default function Counter({ value, setValue }: CounterProps) {
  return (
    <div>
      <button onClick={() => setValue(value - 1)}>Kurang</button>
      <span>{value}</span>
      <button onClick={() => setValue(value + 1)}>Tambah</button>
      <button onClick={() => setValue(0)}>Reset</button>
    </div>
  );
}

