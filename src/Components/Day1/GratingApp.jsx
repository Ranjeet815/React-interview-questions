import React, { useState } from 'react'

function GratingApp() {
    const [grating, setGretings] = useState("");
    const gratingCal = () => {
        const houres = new Date().getHours()
        if (houres < 12) {
            setGretings("Good morning");
        } else if (hour < 18) {
            setGretings("Good after noon");
        } else {
            setGretings("Good Evening")
        }
    }
    return (
        <div>
        <button onClick={()=> gratingCal()}>get gratiges</button>
        <h1>{grating}</h1>
        </div>
    )
}

export default GratingApp
