import React, { useEffect, useState } from 'react';

function DisplayDateTime() {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setDateTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <div>
                <h2>{dateTime.toLocaleString()}</h2>
            </div>
        </div>
    );
}

export default DisplayDateTime;
