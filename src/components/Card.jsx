import React from 'react'

const Card = (props) => {
    console.log(props)
  return (
    <div className='mr-7 mt-5 w-60 inline-block bg-white text-black  p-6 text-center rounded'>
        <img className='ml-8 h-32 w-32 rounded-full mb-3' src={props.profilePhoto || "https://via.placeholder.com/150"} alt={props.name} />
        <h1 className='text-2xl font-semibold mb-4'>{props.name}</h1>
        <h4 className='text-blue-400'>{props.profession}</h4>
        <h2 >{props.city}, {props.age}</h2>
        <button className='mt-5 bg-emerald-500 text-white px-4 py-2 rounded font-medium hover:bg-blue-600 transition'>Button</button>
    </div>
  )
}

export default Card
