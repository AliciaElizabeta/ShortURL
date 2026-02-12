import { useState } from 'react'
import './App.css'

function App() {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")

  const getShortUrl = async () => {
    const response = await fetch("http://localhost:3000/api/shorten", {
      method:"POST",
      headers : {"Content-Type" : "application/json",},
      body : JSON.stringify({url : url}),
    })
    const data = await response.json();
    setShortUrl(data.shortUrl);
    // console.log(data);
  }

  return (
    <>
      <h1>Short URL</h1>
      <div>
        <input type="text" placeholder='Your URL' value={url} onChange={(e) => setUrl(e.target.value)}/>
        <button onClick={() => getShortUrl()}>Shorten</button>
        {shortUrl && (<div>
          <p><a href={shortUrl} target="_blank" >{shortUrl}</a></p>
          <button onClick={() => navigator.clipboard.writeText(shortUrl)} disabled={!shortUrl}>Copy</button>
        </div>)}
      </div>
    </>
  )
}

export default App
