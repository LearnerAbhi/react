import React, {useState, useEffect} from 'react'
import { Routes, Route } from 'react-router-dom'
import axios from 'axios'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Card from './components/Card'
import Home from './components/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'

const App = () => {

  const [users, setUsers] = useState([
    {
      name: "Abhijeet Kumar",
      city: "Punjab",
      age: 22,
      profession: "Software Developer",
      profilePhoto: "https://randomuser.me/api/portraits/men/10.jpg"
    },
    {
      name: "Riya Sharma",
      city: "Delhi",
      age: 21,
      profession: "UI/UX Designer",
      profilePhoto: "https://randomuser.me/api/portraits/women/11.jpg"
    },
    {
      name: "Aman Verma",
      city: "Mumbai",
      age: 23,
      profession: "Data Analyst",
      profilePhoto: "https://randomuser.me/api/portraits/men/12.jpg"
    },
    {
      name: "Sneha Patel",
      city: "Ahmedabad",
      age: 22,
      profession: "Frontend Developer",
      profilePhoto: "https://randomuser.me/api/portraits/women/13.jpg"
    },
    {
      name: "Rahul Singh",
      city: "Lucknow",
      age: 24,
      profession: "Machine Learning Engineer",
      profilePhoto: "https://randomuser.me/api/portraits/men/14.jpg"
    }
  ])

  const [data, setData] = useState([])

  useEffect(() => {
    getData()
  }, [])


  const getData = async () => { 
    const res = await axios.get("https://picsum.photos/v2/list")
    setData(res.data)
    console.log(res.data)
  }

  return (
    <div className='min-h-screen flex flex-col'>
    <Navbar />
      <main className='flex-grow'>
        
      <Routes>
        <Route path='/' element={
      <div className='p-10 flex-grow'>
          {data.map(function(elem, idx){
          return <Home
            key={idx}
            img={elem.download_url}
            author={elem.author}
            id = {elem.id}
          />  
          })}
      </div>
        } />

        <Route path='/card' element={
    <div className='p-10 flex-grow'>
      {users.map(function(elem, idx){
        return <Card
            key={idx}
            name={elem.name}
            city={elem.city}
            age={elem.age}
            profession={elem.profession}
            profilePhoto={elem.profilePhoto}
          />
        
      })}
    </div> 
        } />

        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
      </Routes>

      </main>
    <Footer />
    </div>
  )
}

export default App