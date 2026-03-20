import  { useState } from "react";
function LudoBoard() {  
    let[moves,setMoves]=useState({
        blue:0,
        red:0,
        yellow:0,
        green:0
    });
    // let[count, setCount]=useState(0);

    // yah array is used to keep track of the moves made by each player. Initially, it contains a single string "no movies yet". Whenever a player makes a move, we can update this array to include a new entry indicating which player moved. This allows us to maintain a history of moves that can be displayed to the user or used for other purposes in the application.
    let[arr,setArr]=useState(["no movies yet"]);

    // let updateBlue=()=>{
        
    //     console.log(moves.blue);
    //     setMoves({...moves,blue:moves.blue+1});
    // };

    let updateBlue = () => {
//  why are used the spread operator here? because we want to update only the blue property of the moves object, and we want to keep the other properties unchanged. The spread operator allows us to create a new object that contains all the existing properties of the moves object, and then we can override the blue property with the new value. This way, we can ensure that we are not mutating the original moves object directly, which is important for maintaining state immutability in React.

        setMoves(prevMoves => ({ ...prevMoves, blue: prevMoves.blue + 1 }));
    
//   arr.push("Blue moved");
        setArr([...arr,"Blue moved"]);
        console.log(arr);
    
};

let updateRed = () => {
    setMoves(prev => ({ ...prev, red: prev.red + 1 }));
};

let updateYellow = () => {
    setMoves(prev => ({ ...prev, yellow: prev.yellow + 1 }));
};

let updateGreen = () => {
    setMoves(prev => ({ ...prev, green: prev.green + 1 }));
};

    return (  
        <div> 
            <p>Game Begins!</p>
            <div className="board">
                
                <p>blue moves={moves.blue}</p>
                <button style={{margin: '5px',background: 'blue'}} onClick={updateBlue}>+1</button>


                <p>red moves={moves.red}</p>
                <button style={{margin: '5px',background: 'red'}} onClick={updateRed}>+1</button>


                <p>yellow moves={moves.yellow}</p>
                <button style={{margin: '5px',background: 'yellow'}} onClick={updateYellow}>+1</button>

                
                <p>green moves={moves.green}</p>
                <button style={{margin: '5px',background: 'green'}} onClick={updateGreen}>+1</button>

            </div>
        </div>  
    );  
}

export default LudoBoard;



// //second will the add the code to /**
//  import { useState } from "react";

// function LudoBoard() {

//   const [moves, setMoves] = useState({
//     blue: 0,
//     red: 0,
//     yellow: 0,
//     green: 0
//   });

//   const [arr, setArr] = useState(["no moves yet"]);

//   const updateBlue = () => {
//     setMoves(prev => ({ ...prev, blue: prev.blue + 1 }));
//     setArr(prev => [...prev, "Blue moved"]);
//   };

//   const updateRed = () => {
//     setMoves(prev => ({ ...prev, red: prev.red + 1 }));
//     setArr(prev => [...prev, "Red moved"]);
//   };

//   const updateYellow = () => {
//     setMoves(prev => ({ ...prev, yellow: prev.yellow + 1 }));
//     setArr(prev => [...prev, "Yellow moved"]);
//   };

//   const updateGreen = () => {
//     setMoves(prev => ({ ...prev, green: prev.green + 1 }));
//     setArr(prev => [...prev, "Green moved"]);
//   };

//   return (
//     <div>
//       <p>Game Begins!</p>

//       <div className="board">
//         <p>Blue moves = {moves.blue}</p>
//         <button style={{ margin: "5px", background: "blue", color: "white" }} onClick={updateBlue}>+1</button>

//         <p>Red moves = {moves.red}</p>
//         <button style={{ margin: "5px", background: "red", color: "white" }} onClick={updateRed}>+1</button>

//         <p>Yellow moves = {moves.yellow}</p>
//         <button style={{ margin: "5px", background: "yellow" }} onClick={updateYellow}>+1</button>

//         <p>Green moves = {moves.green}</p>
//         <button style={{ margin: "5px", background: "green", color: "white" }} onClick={updateGreen}>+1</button>
//       </div>

//       <h3>Move History</h3>
//       <ul>
//         {arr.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default LudoBoard;
