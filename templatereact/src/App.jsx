import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {

 
  const [count, setCount] = useState(0)

  return (
    <>
       <h1 className="bg-green-400 text-black p-4 rounded-xl">
          tailwind test
    </h1>
    <Card channel="air drops 17" description="best air drops for noise cancelling" price="$100" />
    <Card channel="air drops 18" description="best air drops 18 for noise and some fetures " price="$120"/>

    <Card channel="air drop 19" description="latest version " price="$150"/>

  

    
    </>
  )
}

export default App
