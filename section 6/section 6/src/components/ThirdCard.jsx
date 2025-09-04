import React from 'react'
import {useState} from 'react'


const ThirdCard = () => {
    const [val,setVal]=useState([1,2,3,4,5,6 ]);
    
  return (
    <div className='p-5'>
      {val.map((item)=> <h1>{item}</h1>)}
      <button onClick={()=>setVal(()=>{
        return val.filter((ele,index)=>{
            return index!=2;
        })
      }) } className='px-3 py-1 bg-blue-600 text-white text-xs rounded-full'>click</button>
    
    </div>
  )
}

export default ThirdCard
