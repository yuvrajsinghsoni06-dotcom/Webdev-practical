import React , {useState,useEffect} from 'react'


function Question1() {
 
  const [isLiked, setIsLiked] = useState(false);

 
  const handleToggle = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="Btn">
      {
         
      }
      <button className="button" onClick={handleToggle}>
        {isLiked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default Question1;


