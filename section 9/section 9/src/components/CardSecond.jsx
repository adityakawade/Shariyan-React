import React from 'react'

const CardSecond = ({ values, handleClick, cardindex}) => {
    const { image, name, profession , friends } = values
    return (
        <div className='w-52  bg-white  rounded-md overflow-hidden'>
            <div className='w-full h-40 bg-sky-200'>
                <img className='w-full h-full object-cover object-[center-top]' src={image} />
            </div>
            <div className='w-full p-3'>
                <h3 className='text-xl font-semibold'>{name}</h3>
                <h5 className='text-xs'>{profession}</h5>
                <button 
                onClick={()=>handleClick(cardindex)} 
                className={`mt-4 px-3 py-1 text-xs text-white ${friends?"bg-blue-500":"bg-red-400"} rounded-md font-semibold`}>{friends === true ?" Friends":"Add Friends"}</button>
            </div>
        </div>
    )
}

export default CardSecond
