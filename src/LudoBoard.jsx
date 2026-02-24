import  { useState } from "react";
function LudoBoard() {  
    let[moves,setMoves]=useState({
        blue:0,
        red:0,
        yellow:0,
        green:0
    });
    // let[count, setCount]=useState(0);
    let[arr,setArr]=useState(["no movies yet"]);

    // let updateBlue=()=>{
        
    //     console.log(moves.blue);
    //     setMoves({...moves,blue:moves.blue+1});
    // };

    let updateBlue = () => {
//   
        setMoves(prevMoves => ({ ...prevMoves, blue: prevMoves.blue + 1 }));
    
//   arr.push("Blue moved");
        setArr([...arr]);
    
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
                <button style={{margin: '5px',background: 'green'}}>+1</button>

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
