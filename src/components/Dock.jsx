import React from 'react'
import "./dock.scss"
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import Resume from './windows/Resume'
import Spotify from './windows/Spotify'
const Dock = ({windowsState, setWindowsState}) => {
  return (
    <footer className='dock' >
       

        <div
       onClick={()=>{setWindowsState(state=>({...state,github:true}))}}
         className="icon github"><img className='img' src="/doc-icons/github.svg" alt="" /></div>
        
        <div
         onClick={()=>{setWindowsState(state=>({...state,note:true}))}}
        
        className="icon note"><img className='img' src="/doc-icons/note.svg" alt="" /></div>

        <div
         onClick={()=>{setWindowsState(state=>({...state,Resume:true}))}}
         
         className="icon  pdf"><img className='img' src="/doc-icons/pdf.svg" alt="" /></div>

        <div 
         onClick={()=>{window.open("https://calendar.google.com/","_blank")}}
        
        className="icon calender"><img className='img' src="/doc-icons/calender.svg" alt="" /></div>

        <div
         onClick={()=>{setWindowsState(state=>({...state,spotify:true}))}}
        
        className="icon spotify"><img  className='img' src="/doc-icons/spotify.svg" alt="" /></div>

    
        <div
        onClick={()=>{window.open("mailto:zulfikar1547@gmail.com","_blank")}}
          className="icon mail"><img className='img' src="/doc-icons/mail.svg" alt="" /></div>

        <div 
        onClick={()=>{window.open("https://www.linkedin.com/in/md-zulfikar-bb33bb34a","_blank")}}
        
        className="icon link"><img  className="img" src="/doc-icons/link.svg" alt="" /></div>

        <div
         onClick={()=>{setWindowsState(state=>({...state,cli:true}))}}
        
        className="icon cli"><img className='img' src="/doc-icons/cli.svg" alt="" /></div>





        
        
    </footer>
  )
}

export default Dock


/**
 github
 note
 pdf
 calender
 spotify
 mail
 link
 cli
 */
