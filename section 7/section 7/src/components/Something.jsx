import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";

const Something = () => {
  const [val, setVal] = useState(false);
  return (
    <div className="w-full h-screen bg-zinc-300 flex items-center justify-center ">
      <div className="w-60 h-32 bg-zinc-500 rounded flex  relative overflow-hidden">
        <img
          className={`w-full h-full object-cover  transition-transform duration-300 ease-in-out  ${
            val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"
          } shrink-0 `} src="https://images.unsplash.com/photo-1753973975182-6f15378aac7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D" alt=""  
        />
        <img
          className={`w-full h-full object-covertransition-transform duration-300 ease-in-out ${
            val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"
          } shrink-0   `} src="https://plus.unsplash.com/premium_photo-1750180730952-789a4a32d451?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D" alt=""
        />
        <span
          onClick={() => setVal(() => !val)}
          className="w-8 h-8 bg-[#dadada7b] absolute bottom-[10%] left-1/2 -translate-x-[50%] -translate-y-[50%] flex justify-center items-center rounded-full"
        >
          <FaArrowRightLong size={".7em"} />
        </span>
      </div>
    </div>
  );
};

export default Something;
