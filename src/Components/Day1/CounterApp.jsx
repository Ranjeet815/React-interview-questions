import React, { useState } from 'react'

const CounterApp = () => {
    const [count, setCount] = useState(0)
    return (
        <div>
            <h1>Day one</h1>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>Increemnt</button>
            <button onClick={() => setCount(count - 1)}>Decreements</button>
        </div>
    )
}

export default CounterApp
