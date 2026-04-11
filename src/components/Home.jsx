import React from 'react'

const Home = (props) => {
  return (
    <div className='flex mt-5 items-center gap-5 border-2 border-gray-300 p-5 rounded-lg'>
      <img src={props.img} alt={props.author} className='w-auto h-56' />
      <h3 className='text-lg font-bold'>{props.author}</h3>
    </div>
  )
}

export default Home