import React from 'react'
import { useState } from 'react';

const Seventh = () => {
    const [val, setVal] = useState([
        { name: "aditya", age: 24 },
        { name: "shivam", age: 17 },
        { name: "gau", age: 14 }
    ]);
    return (
        <div className='p-5'>
            {val.map((item) => (
                <div>
                    <h1>{item.name}</h1>
                    <h2>{item.age}</h2>
                </div>
            ))}
            <button onClick={() => setVal(() => {
                return val.map((ele) => {
                    return ele.name === "shivam" ? ({ name: "shivam", age: 100 }) : ele
                })
            })} className='px-3 py-1 bg-blue-600 text-white text-xs rounded-full'>click</button>

        </div>
    )
}

export default Seventh
