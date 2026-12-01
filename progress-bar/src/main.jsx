import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


import { useState } from 'react'

function Apps() {

  const [isComplete, setIsComplete] = useState(0);
  const [isProgress, setisProgress] = useState(false);

    function handleStart() {
        
    


  }

    
  }