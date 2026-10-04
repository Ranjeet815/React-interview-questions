import React, { useEffect, useState } from 'react'

function DIsgitalClock() {
    const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div>
       <h1>{time.toLocaleTimeString()}</h1>
    </div>
  )
}

export default DIsgitalClock
