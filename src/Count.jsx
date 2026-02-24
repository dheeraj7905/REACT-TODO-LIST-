// function Count() {
// let Count = 0;

// function inCount() {
//   Count += 1;
//   console.log(Count);
// }

//     return (
//       <div>
//         {/* yah increse nahi ho rha hai */}
//         <h>Count={Count}</h>
//         <button onClick={inCount}>Increment</button>
//       </div>
//     );
//   }     
//   export default Count;

// second to change the ui concent


// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Count = {count}</h2>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   );
// }

// export default Counter;




// yah some thing hai jo maine delete kiya hai


import { useState } from "react";
function int(){
  console.log("function int called");
  return Math.random();
  return 0;
}
function Counter() {
  // const [count, setCount] = useState(0);
  const [count, setCount] = useState(int());
  console.log("component re rendered");
  // console.log(`count = ${count}`);

  const increment=()=> {
    
    setCount(prevCount => prevCount + 1);
 setCount((currCount)=>{
      return currCount + 1;
 });
//  setCount((currCount)=>{
//       return currCount + 1;
//  });
    // setCount(25);

  };

  return (
    <div>
      <h2>Count = {count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;

