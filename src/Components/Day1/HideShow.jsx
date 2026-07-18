import React, { useState } from "react"
const HideShow = () => {
    const [hide, setVisible] = useState(false)
    return(
        <>
        <button onClick={()=> setVisible(!hide)}>{hide ? "show" : "hide"}</button>
        {hide && <h1>text show</h1>}
        </>
    )
}

export default HideShow