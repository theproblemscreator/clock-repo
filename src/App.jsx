import { useState } from 'react'
import './App.css'
import DisplayClock from './components/DisplayClock'
import Profile from './components/Profile'


function App() {

  return (
    <>
      <h1>Clock Timers</h1>
      <hr />

      <DisplayClock />
      <Profile/>
    </>
  )
}

export default App
