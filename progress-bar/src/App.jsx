// import React from "react";
import { useState } from "react";

import './App.css'


function App() {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  function handleStart() {
    // setProgress(0)
    // setIsComplete(false)
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval)
          setIsComplete(true)
          return 100
        }
        return prevProgress + 1
      })
    }, 30)
  }


  return (
    <>

      <h2 style={{ color: 'black' }}>Three second indicator progress bar</h2>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', justifyContent: 'center', flexDirection: 'column' }}>
        <div className="progress-bar" style={{ width: '100%', height: '30px', marginTop: '10px', }}>
          <button style={{ color: "white", backgroundColor: "blue" }} onClick={handleStart}>Start</button>
          <button style={{ marginLeft: '10px', color: "white", backgroundColor: "red" }} onClick={() => { setProgress(0); setIsComplete(false) }}>Reset</button>
          <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'red' }}></div>
          <h3 style={{ marginLeft: '20px' }}>{progress}%</h3>
        </div>
        {isComplete && <p>Progress complete</p>}
      </div>

    </>

  )


}

export default App

