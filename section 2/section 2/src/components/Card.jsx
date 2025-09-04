import React from "react";

const Card = () => {
  return (
    <div className="w-full bg-zinc-200 h-screen">
        <div className="w-52 4 bg-zinc-100 absolute left-1/2  top-1/2 -translate-x-[50%] -translate-y-[50%] rounded-md">
            <div className="w-full h-32 bg-zinc-300"><img className="w-full object-cover h-full" src="https://images.unsplash.com/photo-1624521793559-136bfe16fc86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YW1hem9uJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"/></div>

            <div className="w-full px-3 py-4">
                <h2 className="font-semibold">Amazon Basics.</h2>
                <p className="text-xs mt-5">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea eos praesentium necessitatibus?
                </p>
            </div>
        </div>
    </div>
  );
};

export default Card;
