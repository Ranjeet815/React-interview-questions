import React, { useState } from 'react'

function HideShowPassword() {
    const [showPassword, setShowPassword] = useState(false)
  return (
    <div>
    <input type={showPassword ? "text" : "password" } />   
    <button onClick={()=> setShowPassword(!setShowPassword)}>{showPassword ? "hide" : "show"}</button>
    </div>
  )
}

export default HideShowPassword
