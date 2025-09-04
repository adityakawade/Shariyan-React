import React, { useState } from 'react'

const App = () => {
  const [val, setVal] = useState({ name: "aditya", isBanned: false });
  return (
    <div className='px-4'>
      <h1>name : {val.name}</h1>
      <h2>banned : {val.isBanned.toString()}</h2>
      <button onClick={() => setVal({ ...val, isBanned: !val.isBanned })} className='px-2 py-1 bg-sky-500 text-white m-2 rounded-full'>change</button>
    </div>
  )
}

export default App
