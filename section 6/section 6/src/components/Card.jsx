import React from "react";
import { useState } from "react";

const Card = () => {
  const [val, setVal] = useState({ name: "aditya", isBanned: false });
  return (
    <div>
      <h1>name: {val.name}</h1>
      <h2>banned : {val.isBanned.toString()}</h2>
      <button
        onClick={() => setVal({ ...val, isBanned: !val.isBanned })}
        className={`px-3 py-1 ${
          val.isBanned === true ? "bg-blue-600" : "bg-red-400"
        } rounded-full text-xs mt-3 text-white`}
      >
        change
      </button>
    </div>
  );
};

export default Card;
