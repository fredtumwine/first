import React from 'react'

import { useState ,useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios' 
function Appointment() {

  const navigate = useNavigate();

  const [appointments,setAppointments] = useState([]);

  useEffect(()=>{
    getAppoint();
  },[]);

  const getAppoint = async()=>{

    const response = await axios.get('http://localhost:5000/geting')

    setAppointments(response.data.appointment);
  }
  
  const deleted  = async(id)=>{
    await axios.delete(`http://localhost:5000/deleteApp/${id}`)
    getAppoint();
  }
 
  return (
    <div>
      <button onClick={()=>navigate('/addApp')}>ADD NEW APPOINTMENT</button>
      <table>
        <thead>
          <tr>
            <td>patient</td>
            <td>doctor</td>
            <td>date</td>
            <td>action</td>

          </tr>
        </thead>
        <tbody>
          {
            appointments.map((appoint)=>(
              <tr key={appoint._id}>
                <td >{appoint.patient.name}</td>
                <td >{appoint.doctor.name}</td>
                <td >{appoint.date}</td>
                <td>
                  <button onClick={()=>deleted(appoint._id)}>delete</button>
                  <button onClick={()=>navigate(`/updates/${appoint._id}`)}>update</button>

                </td>

              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default Appointment