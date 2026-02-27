import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import axios from 'axios'
import Userlist from './pages/Userlist'
import Userdetails from './pages/Userdetails'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'

const App = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(res);
    setUsers(res.data);
  }

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/users' element={<Userlist getUsers={getUsers} users={users} />} />
        <Route path='/details/:id' element={<Userdetails />} />
      </Routes>
    </div>
  )
}

export default App