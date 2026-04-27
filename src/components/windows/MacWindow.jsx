import React from 'react'
import {Rnd} from "react-rnd"
import "./window.scss"



const MacWindow = ({children, width="40vw", height="40vh", windowName, windowsState, setWindowsState }) => {
  return (
     <Rnd
     default={{
        width:width,
        height:height,
        x:300,
        y:200
     }}

     >
        {/* <img src="" height={300} width={300} alt="" /> */}

        <div className="window">
            <div className="navbar">
                <div className="dots">
                    <div
                    onClick={()=>setWindowsState(state=>({...state, [windowName]:false}))}
                     className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>
                <div className="title"><p>zulfikar - zsh</p></div>
            </div>
            <div className="main-content">
                {children}
            </div>

        </div>
     </Rnd>
  )
}

export default MacWindow
