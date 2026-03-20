import { useState } from "react";

function LikeButton() {
  // is component hum ander likhe state use karenge
const [isLiked, setIsLiked] = useState(false);
const [count, setCount] = useState(0);
    let toggleLike = () => {
        setIsLiked(!isLiked);
        setCount(count + 1);
        console.log("liked");
    };
    let style={
        cursor: "pointer",
        fontSize: "24px",
        color: isLiked ? "red" : "black"
    };
    return (
        <>
        <p>Count: {count}</p>
      <p onClick={toggleLike} >
        {isLiked ? (
          <i class="fa-solid fa-heart" style={style}></i>
        ) : (
          <i class="fa-regular fa-heart"></i>
        )}
        
      </p>
        </>
    );
  } 
    export default LikeButton;