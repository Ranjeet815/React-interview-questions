import React, { useState } from 'react'

function CharacterCounterApp() {
    const [text, setText] = useState("")
    const wordCount = (str) => {
        console.log(str)
        let count = 0;
        let inWord = false
        for (let char of str) {
        if(char !== " " && !inWord){
            count++;
            inWord = true;
        }else{
            inWord = false;
        }
        }
        return count
    }
    return (
        <div>
            <textarea type="text" value={text} onChange={(e) => setText(e.target.value)} />
            <h4>{text.length}</h4>
            <h4>word count: {wordCount(text)}</h4>
        </div>
    )
}

export default CharacterCounterApp
