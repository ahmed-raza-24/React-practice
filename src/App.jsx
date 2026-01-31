import React from 'react'
import { useState } from 'react'

export const App = () => {

  const [title, settitle] = useState('')
  const [email, setemail] = useState('')

  const [allusers, setAllusers] = useState([])

  function setHandler(e){
    e.preventDefault()

    setAllusers([...allusers, {title,email}])

    settitle('')
    setemail('')
  }

  return (
    <div>
      <form onSubmit={setHandler}>
      <input type='text'
      placeholder='Enter Name'
      value={title}
      required
      onChange={(e)=>{
        settitle(e.target.value)
      }}
      >
      </input>
      <input type='text'
      placeholder='Enter email'
      value={email}
      required
      onChange={(e)=>{
        setemail(e.target.value)
      }}
      >
      </input>
      <button>Submit</button>
      </form>

      {allusers.map(function(elem, idx) {
        return <div key={idx}>
          <h2>{elem.title}</h2>
          <p>{elem.email}</p>
          </div>
      })}

    </div>
  )
}

export default App