import React, { useState } from 'react';

function ToggleApp() {
    const [dark, setDark] = useState(false);
  return (
    <div style={{
        background: dark ? "black" : "white",
        color: dark ? "black" : "white",
        height:  "100vh",
        padding:  "20px"
    }}>
        <h2>{dark ? "dark mode" : "light mode"}</h2>
        <button onClick={()=> setDark(!dark)}>{dark ? "dark mode" : "light mode"}</button>
      
    </div>
  );
}

export default ToggleApp;
