import React ,{useState} from 'react'

const MultiCounter = () => {
    const [count, setCount] = useState(0);
    console.log( count);
//    const[num,setNum] = useState(0);

  return (
    <>
    <div>MultiCounter</div>
    <h1> Count : {count}</h1>
    <button onClick={() => setCount(count + 1)}>Count1</button>

    <h1> Num : {num}</h1>
   <button onClick={() => setNum(num + 1)}>Count2</button>
    </>
  )
}

export default MultiCounter 