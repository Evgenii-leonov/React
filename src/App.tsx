import { useState } from 'react'

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


import './App.css';
import  AppBar  from './AppBar.tsx';




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <AppBar />
      <div style={{marginTop: '100px'}}/>
      
      </>
  )
}

export default App
