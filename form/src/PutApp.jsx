import axios from 'axios'
import React from 'react'

import { useState ,useEffect} from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function PutApp() {

  const navigate = useNavigate();
  const {id} = useParams();

  const [formData,setFormData] = useState({
    doctorId:'',
    patientId:'',
    date:''
  });
  const [patient,setpatient] = useState([]);
  const [doctor,setDoctor] = useState([]);

  useEffect(()=>{
    getDoctor();
    getPatient();
    getAll();
  },[]);

  const getAll = async()=>{
    
    const res = await axios.get(`http://localhost:5000/geting/${id}`)

    const appoint = res.data.appointment;
    setFormData({
      doctorId:appoint.doctor?._id,
      patientId:appoint.patient?._id,
      date:appoint.date ? new Date(appoint.date).toISOString().split('T')[0]:''


    })
  }

  const getDoctor = async()=>{
    const response = await axios.get("http://localhost:5000/getDoctor")
    setDoctor(response.data.doctors);
  }

  const getPatient = async()=>{

    const response = await axios.get("http://localhost:5000/patients")

    setpatient(response.data.patient);
  }

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()

    const response = await axios.put(`http://localhost:5000/putApp/${id}`,formData);

    const data = response.data.appointment;
    if(data.message == 'record found in the database'){
      alert("record found in the database");
    }
    else{
      navigate('/appointment')
    }
  }
  return (
    <div>
      <form action=""onSubmit={handleSubmit}>
        <label htmlFor="">doctor</label>
        <select name="doctorId" id=""value={formData.doctorId} onChange={handleChange}>
           {
            doctor.map((doc)=>(
              <option key={doc._id} value={doc._id}>{doc.name}</option>
            ))
          }
          </select><br />
        <label htmlFor="">patient</label>
        <select name="patientId" id="" value={formData.patientId} onChange={handleChange}>
          {
            patient.map((pat)=>(
              <option key={pat._id} value={pat._id}>{pat.name}</option>
            ))
          }
          
          </select><br />
        <label htmlFor="">date</label>
        <input type="date"name='date' value={formData.date} onChange={handleChange} />
        <button>UPDATE</button>
      </form>
    </div>
  )
}

export default PutApp