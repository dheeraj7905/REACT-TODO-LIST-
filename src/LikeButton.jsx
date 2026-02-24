import { useState } from "react";

function LikeButton() {
  // is component hum ander likhe state use karenge
const [isLiked, setIsLiked] = useState(false);
    let toggleLike = () => {
        setIsLiked(!isLiked);
        console.log("liked");
    };
    let style={
        cursor: "pointer",
        fontSize: "24px",
        color: isLiked ? "red" : "black"
    };
    return (
        <>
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