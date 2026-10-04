import React, { useState } from 'react'

function PasswordStrength() {
  const [straight, setStraight] = useState(0)
  const [password, setPassword] = useState('')
  const chaeckPass = (val) => {
    setPassword(val)
    if (val.length < 6) {
      setStraight("week");
    }else if(val.length >=6 && /[A-Z]/.test(val) && /[0-9]/.test(val)){
      setStraight("Strong")

    }else{
      setStraight("Medium")
    }
  }
  return (
    <div>
      <input type='password' value={password} onChange={(e) => chaeckPass(e.target.value)} />

      <h2>password stright : {straight}</h2>
    </div>
  )
}

export default PasswordStrength
