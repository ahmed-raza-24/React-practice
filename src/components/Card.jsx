import React from 'react'

export const Card = (props) => {

  return (
    <div className='lg:w-[23vw] md:w-[30vw] sm:w-[45vw] rounded-b-xl py-8 px-8 flex items-center flex-col text-center'>
        <img className='h-24 w-24 rounded-full object-center object-cover' src={props.elem.imageURL}></img>
        <h1 className='text-2xl mt-2 font-bold'>{props.elem.title}</h1>
        <h5 className='text-blue-500 text-lg font-semibold my-2'>{props.elem.role}</h5>
        <p className='text-sm font-medium leading-tight'>{props.elem.desc}</p>
        <button onClick={()=>{
            props.setDeleteHandler(props.idx)
        }} className='px-4 py-2 rounded text-xs cursor-pointer active:scale-95 bg-red-600 text-white font-semibold mt-3'>Remove</button>
    </div>
  )
}

export default Card