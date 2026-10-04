import React, { useState } from 'react'

function PasswordMatch() {
    const [password, setPassword] = useState("");
    const [confirm, setConfiemPass] = useState("");
    const [match, setMatchPassword] = useState(false)
    const passWordMatch = (val) => {
        setConfiemPass(val)
        if(password === val ){
            setMatchPassword(true)
        }else{
            setMatchPassword(false)
        }
    }
    return (
        <div>
            <input value={password} type='password' placeholder='enter your password' onChange={(e) => setPassword(e.target.value)} />
            <input value={confirm} type='password' placeholder='enter your confirm password' onChange={(e) => passWordMatch(e.target.value)} />
            <h2>match your password: {match ? "yes" : "No"}</h2>
        </div>
    )
}

export default PasswordMatch
