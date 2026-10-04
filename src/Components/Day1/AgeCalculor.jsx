import React, { useState } from 'react'

function AgeCalculor() {
    const [dob, setDateBirthAge] = useState("")
    const [age, setAge] = useState(0)
    const calculaterAge = () => {
        const bithDay = new Date(dob)
        const today = new Date()

        let years = today.getFullYear() - bithDay.getFullYear();
        const month = today.getMonth() - bithDay.getMonth();

        if (month < 0 || (month === 0 && today.getDate() < bithDay.getDate())) {
            years --;

        }
        setAge(years);
    }
    return (
        <div>
            <input
                type={'date'}
                value={dob}
                onChange={(e) => setDateBirthAge(e.target.value)}
            />
            <button onClick={() => calculaterAge()}>calculate Age</button>
            {console.log(age)}
            <p>Age: {age} years</p>
        </div>
    )
}

export default AgeCalculor
