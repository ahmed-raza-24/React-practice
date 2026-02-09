import { useEffect, useState } from 'react'
import axios from 'axios'

export const App = () => {

  const [username, setUserName] = useState('')

  const [num, setNum] = useState(0)

  const getData  = async()=>{
    const response = await axios.get('https://randomuser.me/api/')
    setUserName((response.data.results[0].name.first)+ " " +(response.data.results[0].name.last))
  }

  useEffect(function(){
    getData()
  }, [num])
  return (
    <div>
      {username}

      <h1>{num}</h1>
      <br></br>
      <button onClick={()=>{
        setNum(num + 1)
      }}>click here</button>
    </div>
  )
}

export default App