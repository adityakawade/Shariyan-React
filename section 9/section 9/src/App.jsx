import React, { useState } from 'react'
import Card from './components/Card'
import CardSecond from './components/CardSecond'

const App = () => {
  const data = [
    { name: "jhon", profession: "coder", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D", friends: false },
    { name: "Aditya", profession: "painter", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends: false },
    { name: "Shree", profession: "tester", image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends: false },
    { name: "Rahul", profession: "hacker", image: "https://plus.unsplash.com/premium_photo-1722859288966-b00ef70df64b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends: false }
  ]

  const [realdata, setRealdata] = useState(data);

  const handleFriendsButton = (cardindex) => {
    setRealdata((prev) => {
      return prev.map((item, index) => {
        if (index === cardindex) {
          return { ...item, friends: !item.friends }
        }
        return item
      })
    })
  }


  return (
    <>
      {/* <Card text="Add To Cart" color="bg-red-500"/>
      <Card text="Download" color="bg-green-600"/> */}
      <div className=' w-full h-screen bg-zinc-300 flex justify-center items-center gap-4'>
        {realdata.map((item, index) => (
          <CardSecond key={index} values={item} handleClick={handleFriendsButton} cardindex={index} />
        ))}
      </div>
    </>
  )
}

export default App
