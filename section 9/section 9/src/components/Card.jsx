import React from 'react'

const Card = ({ color, text }) => {
    return (
        <div>
            <button
                className={`px-3 py-1 ${color} text-zinc-100 text-xs rounded m-2`}>{text}</button>
        </div>
    )
}

export default Card
