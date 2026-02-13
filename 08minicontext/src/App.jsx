
import './App.css'
import { useState } from 'react'
import Login from './componets/Login'
import Profile from './componets/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
    
    <h1>React with Chai</h1>
    <Login/>
    <Profile/>
    </UserContextProvider>
  )
}

export default App
