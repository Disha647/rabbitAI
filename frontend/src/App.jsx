import { useState } from "react"
import axios from "axios"

function App() {

  const [file,setFile] = useState(null)
  const [email,setEmail] = useState("")
  const [message,setMessage] = useState("")

  const handleUpload = async () => {

    const formData = new FormData()

    formData.append("file",file)
    formData.append("email",email)

    try{

      setMessage("Processing...")

      const res = await axios.post(
        "http://localhost:8000/api/analyze",
        formData
      )

      setMessage("Summary sent successfully!")

    }
    catch(err){

      setMessage("Error processing file")

    }

  }

  return(

    <div style={{padding:40}}>

      <h1>Sales Insight Automator</h1>

      <input
        type="file"
        onChange={(e)=>setFile(e.target.files[0])}
      />

      <br/><br/>

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br/><br/>

      <button onClick={handleUpload}>
        Generate Summary
      </button>

      <p>{message}</p>

    </div>

  )

}

export default App