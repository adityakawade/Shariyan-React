import React from "react";

const Card = () => {
  // Define the data
  const data = [
    {
      image:
        "https://images.unsplash.com/photo-1609075838859-98ccdee213c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YW1hem9uJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
      name: "Amazon Bsics",
      Description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      instock: true,
    },
    {
      image:
        "https://images.unsplash.com/photo-1513477967668-2aaf11838bd6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGFpbHklMjBvYmp8ZW58MHx8MHx8fDA%3D",
      name: "Daily objects",
      Description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      instock: false,
    },
    {
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGhvbmV8ZW58MHx8MHx8fDA%3D",
      name: "Electronics Items",
      Description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      instock: true,
    },
    {
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZHBob25lfGVufDB8fDB8fHww",
      name: "Headphones",
      Description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      instock: false,
    },
  ];
  return (
    <div className="w-full bg-zinc-200 h-screen flex items-center justify-center gap-10 ">
      {data.map((item, index) => (
        <div className="w-52 bg-zinc-100  rounded-md overflow-hidden">
          <div className="w-full h-32 bg-zinc-300">
            <img
              className="w-full object-fill h-full object"
              src={item.image}
            />
          </div>

          <div className="w-full px-3 py-4">
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-xs mt-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea eos
              praesentium necessitatibus?
            </p>
            <button className={`px-4 py-1 mt-3 text-xs rounded-md  text-zinc-100 ${item.instock ? "bg-blue-500" : "bg-red-500"}`}>
              {item.instock ? "In Stock" : "Out of Stock"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
