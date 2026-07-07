import React from 'react'
import Reg from './Reg'
import User from './User'
import Admin from './Admin'
 import {BrowserRouter,Route, Routes} from 'react-router-dom'
import Update from './Update'

function App() {
  return (
    <BrowserRouter>
    <div>
      <Routes>
         <Route path='/admin' element={<Admin/>}/>
         <Route path='/user' element={<User/>}/>
         <Route path='/' element={<Reg/>}/>
         <Route path='/update/:id' element={<Update/>}/>



      </Routes>

    </div>
    </BrowserRouter>
  )
}

export default App