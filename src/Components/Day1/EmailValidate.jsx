import React, { useState } from 'react'

function EmailValidate() {
    const [email, setEmail] = useState("");
    const [itsEmail, setItsEmail] = useState(false);
    const [age, setAge] = useState(0);
    const [itsIs, setItsCOrrectAge] = useState(false)
    const emailCheck = (val) => {
        setEmail(val);
        if (!email.includes('@') || !email.includes('.')) {
            setItsEmail(false)
            return
        }
        setItsEmail(true)

    }
    const phoneNumber = (val) => {
        setAge(val)
        if (age.length === 10 && !isNaN(val)) {
            setItsCOrrectAge(true)
        } else {
            setItsCOrrectAge(false)
        }
    }
    return (
        <div>
            <input value={email} type={'email'} placeholder='enter your email' onChange={(e) => emailCheck(e.target.value)} />
            <h2>this is correct email : {itsEmail ? "yes" : "no"}</h2>
            <input value={age} placeholder='enter your age' onChange={(e) => phoneNumber(e.target.value)} />
            <h2>this is my age : {itsIs ? "yes" : "no"}</h2>
        </div>
    )
}

export default EmailValidate
