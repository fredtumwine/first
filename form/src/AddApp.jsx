import axios from 'axios'
import React from 'react'
import { useState , useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
function AddApp() {

    const navigate = useNavigate();
    const[formData,setFormData] = useState({
        doctorId:'',
        patientId:'',
        date:''
    });

    const [patient,setPatient] = useState([]);
    const [doctor,setDoctor] = useState([]);

    useEffect(()=>{
        getDoctor();
        getPatient();
    },[]);


    const getDoctor = async()=>{

        const response = await axios.get('http://localhost:5000/getDoctor')
        setDoctor(response.data.doctors);
    }

    const getPatient =  async()=>{

        const response = await axios.get("http://localhost:5000/patients")
        setPatient(response.data.patient);
    }

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        const response = await axios.post("http://localhost:5000/addition",formData);

        const data = response.data.Appointment;
        if(data.message =='record already found'){
            alert("record already found");
        }
        else{
            navigate('/appointment');
        }
    }

  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">doctor</label>
            <select name="doctorId" id=""value={formData.doctorId} onChange={handleChange}>
                <option value="">select</option>
                {
                    doctor.map((doc)=>(
                        <option key={doc._id} value={doc._id}>{doc.name}</option>
                    ))
                }
            </select>
            <br />
            <label htmlFor="">patient</label>
            <select name="patientId" id=""value={formData.patientId} onChange={handleChange}>
                
                 <option value="">select</option>
                {
                    patient.map((pat)=>(
                        <option key={pat._id} value={pat._id}>{pat.name}</option>
                    ))
                }
                </select><br />
            <label htmlFor="">date</label>
            <input type="date" name='date' value={formData.date} onChange={handleChange}/>
            <button type='submit'>ADD</button>
        </form>
    </div>
  )
}

export default AddApp