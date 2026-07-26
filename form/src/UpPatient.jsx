import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function UpPatient() {
    const navigate = useNavigate();

    const {id} = useParams();
    const [formData,setFormData] = useState({
        name:'',
        email:'',
        age:'',
        disease:''
    });

    useEffect(()=>{
        getUser();
    },[]);

    const getUser = async()=>{

        const response = await axios.get(`http://localhost:5000/patient/${id}`);
        setFormData(response.data.patient);
    }

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        const posting = await axios.put(`http://localhost:5000/putPatient/${id}`,formData);

        const data = posting.data;
        if(data.message =='email already has been taken'){
            alert('email already has been taken');
        }
        else{
            navigate('/patient');
        }
    }
  return (
    <div>

        <form action="" onSubmit={handleSubmit}>

            <label htmlFor="">name</label>
            <input type="text" name='name' value={formData.name} onChange={handleChange} /><br />
            <label htmlFor="">email</label>
            <input type="text"  name='email' value={formData.email} onChange={handleChange}/><br />
            <label htmlFor="">age</label>
            <input type="text"  name='age' value={formData.age} onChange={handleChange}/><br />

            <label htmlFor="">disease</label>
            <input type="text" name='disease' value={formData.disease} onChange={handleChange} /><br />
            <button type='submit'>update</button>
            </form> 
    </div>
  )
}

export default UpPatient