import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const[longUrl,setLongUrl] = useState("")
  const[shortenUrl,setShortenUrl] = useState("")

  const handleShortner = async() =>{
    const res = await fetch("http://localhost:5000/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl }),
    });
    const data = await res.json()
    setShortenUrl(data.shortenUrl)
  }

   
  return (
    <>
      <div className="card">
        
          <h1>URL SHORTNER</h1>
            <input type="text" placeholder='Enter Url' className="inputUrl" value={longUrl} onChange={(e)=>setLongUrl(e.target.value)} />
          <button onClick={handleShortner}>Shortner</button>
      
        {shortenUrl&&(
          <p>
            Short URL : {" "}
            <a href={shortenUrl} target='_blank' rel="noopener noreferrer" className="link">{shortenUrl}</a>
          </p>
        )}
 
      </div>
    </>
  )
}

export default App
