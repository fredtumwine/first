import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Patient() {

    const navigate = useNavigate();
    const [patients,setPatients] = useState([]);
    

    useEffect(()=>{
        getPatients();
    },[]);

    const getPatients = async()=>{
        const response = await axios.get("http://localhost:5000/patients");

        setPatients(response.data.patient)
    }
    const deleted = async(id)=>{
        await axios.delete(`http://localhost:5000/deletePatient/${id}`)
        getPatients();
    }
  return (
    <div>

        <button onClick={()=>navigate('/addp')}>ADD NEW PATIENT</button>
      <table>
        <thead>
        <tr>
            <td>names</td>
            <td>email</td>
            <td>age</td>
            <td>disease</td>
            <td>action</td>



        </tr>
        </thead>

        <tbody>
            {
                patients.map((patient)=>(
                    <tr key={patient._id}>
                        <td>{patient.name}</td>
                        <td>{patient.email}</td>
                        <td>{patient.age}</td>
                        <td>{patient.disease}</td>
                        <td>
                            <button onClick={()=>deleted(patient._id)}>delete</button>
                            <button onClick={()=>navigate(`/updatePatient/${patient._id}`)}>update</button>

                        </td>

                    </tr>
                ))
            }
        </tbody>
      </table>
    </div>
  )
}

export default Patient