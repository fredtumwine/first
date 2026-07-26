import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Doctor() {
    const navigate = useNavigate();
    const [doctors,setDoctors] = useState([]);

    useEffect(()=>{
        getDoctors();
    },[]);

    const getDoctors = async()=>{

        const response = await axios.get("http://localhost:5000/getDoctor");
        setDoctors(response.data.doctors);


    } 
    const delDoctor = async(id)=>{
        await axios.delete(`http://localhost:5000/deleteDoctor/${id}`);
        getDoctors();
    }
  return (
    <div>
        <button onClick={()=>navigate('/addDoctor')}>ADD NEW DOCTOR</button>
        <table>
            <thead>
                <tr>
                    <td>names</td>
                    <td>email</td>
                    <td>address</td>
                    <td>actions</td>
                </tr>
            </thead>
            <tbody>
                {
                    doctors.map((doctor)=>(
                        <tr key={doctor._id}>
                            <td>{doctor.name}</td>
                            <td>{doctor.email}</td>
                            <td>{doctor.address}</td>
                            <td>
                                <button onClick={()=>delDoctor(doctor._id)}>delete</button>
                                <button onClick={()=>navigate(`/updoctor/${doctor._id}`)}>update</button>

                            </td>


                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

export default Doctor