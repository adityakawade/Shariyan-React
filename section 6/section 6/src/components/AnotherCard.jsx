import React from 'react'
import { useState } from 'react'


const AnotherCard = () => {
  const [val, setVal] = useState({ name: "aditya", age: 25 });
  return (
    <div>
      <button onClick={() => {
        setVal({ ...val, gender: "Male" });
        console.log(val);
      }}>click</button>
    </div>
  )
}

export default AnotherCard
