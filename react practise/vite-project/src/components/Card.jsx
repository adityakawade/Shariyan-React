import React from 'react'

function Card() {

    const data = [
        {
            image: 'https://images.unsplash.com/photo-1624521793559-136bfe16fc86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFtYXpvbnxlbnwwfHwwfHx8MA%3D%3D',
            name: "Amazon Basics",
            description: "this the amazon product for daily use",
            instock: true
        },
        {
            image: 'https://images.unsplash.com/photo-1662947368907-808ab49b9495?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW1hem9uZGFpbHklMjBvYmplY3R8ZW58MHx8MHx8fDA%3D',
            name: "Daily Object",
            description: "this is the best object for daily use",
            instock: false
        },
        {
            image: 'https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D',
            name: "Headphones",
            description: "this is the best headphone for gaming",
             instock:false
        }
    ]
    return (
        <div className='w-full h-screen bg-zinc-200  gap-10 flex justify-center items-center'>
            {data.map((elem, index) => (
                <div key={index} className='w-52  bg-zinc-100  rounded-md overflow-hidden'>

                    <div className='w-full h-32 bg-zinc-300 '>
                        <img className='w-full h-full object-cover' src={elem.image} />
                    </div>

                    <div className=' w-full  px-3 py-4'>
                        <h2 className='font-semibold'>{elem.name}</h2>
                        <p className='text-xs mt-5'>{elem.description}</p>
                        <button className={`px-[8px] py-[9px] mt-2 ${elem.instock ? "bg-blue-500": "bg-red-500"} text-xs rounded-b-md`}>{elem.instock ? "InStock":"Out of Stock"}</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Card
