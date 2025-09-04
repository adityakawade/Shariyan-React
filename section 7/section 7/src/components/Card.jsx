import React from "react";
import { useState } from "react";

const Card = () => {
  const [val, setVal] = useState(false);

  return (
  <div>
    {/* print bahar jao if val is false print mat jao if val is true */}
     <h1>
      {val ? "Mat jao" : "Bahar jao"}
     </h1>
     <button onClick={()=>{setVal(!val)}} className="px-2 py-1 bg-sky-500">change</button>
  </div>
 

  );
};

export default Card;
