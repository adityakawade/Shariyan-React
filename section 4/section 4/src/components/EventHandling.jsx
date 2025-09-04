import React from "react";

const EventHandling = () => {
  // Define the data
  const data = [
    { name: "Mahiya ve", description: "the name of the card displayed" },
    { name: "O Rangarez", description: "the name of the card displayed" },
    {
      name: "Tumhare Honthon pe",
      description: "the name of the card displayed",
    },
    { name: "Tum se", description: "the name of the card displayed" },
  ];

  const handleClick=()=>{alert("hey you clicked on download")}
  return (
    <div className="w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center flex-col">
      {data.map((item, index) => (
        <div className=" w-90 px-3 py-2 bg-zinc-100 song rounded-md">
          <h3 className="font-semibold text-xl">{item.name}</h3>
          <p className="text-xs mt-2 ">
           {item.description}
          </p>
          <button onClick={handleClick} className="px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100 rounded mt-3">
            Download Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default EventHandling;
