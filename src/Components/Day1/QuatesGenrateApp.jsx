import React, { useState } from 'react'

function QuatesGenrateApp() {
    const quotes = [
    "Believe in yourself.",
    "Never give up.",
    "Success comes with hard work.",
    "Stay positive.",
    "Keep moving forward."
  ];
    const [quote, setQuates] = useState(quotes[0])
    const genrateQuates = () =>{
        setQuates(quotes[Math.floor(Math.random() * quotes.length)])
    }
  return (
    <div>
      <h2>{quote}</h2>
      <button onClick={()=> genrateQuates} >Genrate quates</button>
    </div>
  )
}

export default QuatesGenrateApp
