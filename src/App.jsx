import React from 'react'
import { useState } from 'react'
import Card from './components/Card'

export const App = () => {

  const [title, settitle] = useState('')
  const [image, setImage] = useState('')
  const [role, setRole] = useState('')
  const [desc, setDesc] = useState('')

  const [allusers, setAllusers] = useState([])

  function setHandler(e){
    e.preventDefault()

    setAllusers([...allusers, {title,image,role,desc}])

    settitle('')
    setImage('')
    setDesc('')
    setRole('')
  }

  function setDeleteHandler(idx){
    const copyuser = [...allusers]
    copyuser.splice(idx,1)
    setAllusers(copyuser)
  }

  return (
    <div className='h-screen bg-black text-white'>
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
      value={image}
      required
      onChange={(e)=>{
        setImage(e.target.value)
      }}
      >
      </input>
      <input type='text'
      placeholder='Enter Role'
      value={role}
      required
      onChange={(e)=>{
        setRole(e.target.value)
      }}
      >
      </input>
      <input type='text'
      placeholder='Enter Description'
      value={desc}
      required
      onChange={(e)=>{
        setDesc(e.target.value)
      }}
      >
      </input>
      <button className=' px-5 py-2 text-xl active:scale-95 cursor-pointer font-semibold bg-emerald-700 rounded m-2 w-[97%]'>Create User</button>
      </form>

      {allusers.map(function(elem, idx) {
       return <Card idx={idx} elem={elem} setDeleteHandler={setDeleteHandler} />
      })}

    </div>
  )
}

export default App