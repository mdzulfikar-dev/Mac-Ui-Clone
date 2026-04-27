import React from 'react'
import "./nav.scss"
import DateTime from './DateTime'
const Nav = () => {
  return (
    <nav className='nav'>
        <div className="left">
            <div className="apple-icon">
                <img className='ap' src="/doc-icons/apple.svg" alt="" />
            </div>

            <div className="nav-item"><p>Zulfikar</p></div>
            <div className="nav-item"><p>File</p></div>
            <div className="nav-item"><p>Window</p></div>
            <div className="nav-item"><p>Terminal</p></div>
        </div>
        <div className="right">
            <div className="nav-icon">
                <img className='ap' src="/doc-icons/wifi.svg" alt="" />
            </div>
            <DateTime/>
        </div>
    </nav>
  )
}

export default Nav
