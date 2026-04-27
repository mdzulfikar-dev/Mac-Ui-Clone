import React ,{useEffect} from 'react'
import { useState } from 'react'
import Markdown from "react-markdown"
import MacWindow from './MacWindow'
import "./notes.scss"
import SyntaxHighlighter from 'react-syntax-highlighter';
import {atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
const Note = ( {windowName,windowsState,setWindowsState}) => {
    const [markdown, setMarkdown] = useState(null)
    useEffect(()=>{
        fetch("/note.txt")
        .then(res=>res.text())
        .then(text=>setMarkdown(text))
    },[])
  return (
      <MacWindow windowName={windowName}  windowsState={windowsState}  setWindowsState={setWindowsState} >
        <div className="note-window">
            { markdown ? <SyntaxHighlighter style={atelierDuneDark}>{markdown}</SyntaxHighlighter>:<p>Loading..</p>}
        </div>
      </MacWindow>
  )
}

export default Note
