import React from 'react'
import Reg from './Reg'
import Login from './Login'

import {BrowserRouter, Link, Route, Routes} from 'react-router-dom'
import All from './All'
import User from './User'
import Update from './Update'
import Patient from './Patient'
import UpPatient from './UpPatient'
import AddPatient from './addPatient'
import Doctor from './Doctor'
import AddDoctor from './AddDoctor'
import UpDoctor from './UpDoctor'
import Appointment from './Appointment'
import AddApp from './AddApp'
import PutApp from './PutApp'







function App() {
  return (
    <BrowserRouter>
    <div>
      <Link to='/'></Link>
      <Link to='/login'></Link>


      <Routes>
        <Route path='/' element={<Reg/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/all' element={<All/>}/>
        <Route path='/user' element={<User/>}/>
        <Route path='/update/:id' element={<Update/>}/>
        <Route path='/patient' element={<Patient/>}/>
        <Route path='/updatePatient/:id' element={<UpPatient/>}/>
        <Route path='/addp' element={<AddPatient/>}/>
        <Route path='/doctor' element={<Doctor/>}/>
        <Route path='/addDoctor' element={<AddDoctor/>}/>
        
        <Route path='/updoctor/:id' element={<UpDoctor/>}/>
        <Route path='/appointment' element={<Appointment/>}/>
        <Route path='/addApp' element={<AddApp/>}/>
        <Route path='/updates/:id' element={<PutApp/>}/>

        















        

      </Routes>

    </div>
    </BrowserRouter>
  )
}

export default App