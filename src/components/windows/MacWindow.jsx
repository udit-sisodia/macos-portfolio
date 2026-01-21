import React from 'react'
import "./macwindow.scss"
import {Rnd} from "react-rnd"

const MacWindow = ({children ,  width="40vw",height="45vh" ,  windowName, setWindowsState}) => {
  return (
    <Rnd
     default={{
                width: width,
                height: height,
                x: 160,
                y: 100
     }}
    >
        <div className="window">
            <div className="nav">
                <div className="dots">
                    <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))} className="dot red" ></div>
                    <div  
                    
                    className="dot yellow"></div>
                    <div className="dot green"></div>
                    
                </div>
                <div className="title"><p>uditsisodia - zsh</p></div>
            </div>
            <div className="main-content">
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow
