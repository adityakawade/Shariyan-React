import React from 'react'

function MusicDownload() {
    const data = [
        {
            name: "Mahiya ve",
            description: "this song is vey famous"

        },
        {
            name: "sahiba ve",
            description: "this song is vey famous"
        },
        {
            name: "sanam teri kasam",
            description: "this song is vey famous"
        }]
    return (


        <div className='w-full h-screen bg-zinc-300 flex justify-center items-center gap-10 flex-col'>
            {data.map((ele, index) => (
                <div className="song px-3 py-2   bg-zinc-100 rounded w-60">
                    <h3 className='font-semibold text-xl'>{ele.name}</h3>
                    <p className='text-xs mt-2 '>{ele.description}</p>
                    <button onClick={()=>{}} className='px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100 rounded mt-3'>Download Now</button>
                </div>

            ))}
        </div>
    )

}



export default MusicDownload
