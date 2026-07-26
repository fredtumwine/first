import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddDoctor() {
    const navigate = useNavigate();
    const [formData,setFormData] = useState({
        name:'',
        email:'',
        address:''
    });

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        const response = await axios.post("http://localhost:5000/doctor",formData);

        const data = response.data;

        if(data.message =="doctor already found in the database"){
       alert("doctor already found in the database");
        }
        else{
            navigate('/doctor');
        }


    }
  return (
    <div>
        <form action=""onSubmit={handleSubmit}>
            <label htmlFor="">name</label>
            <input type="text"  name='name' value={formData.name} onChange={handleChange}/><br />
            <label htmlFor="">email</label>
            <input type="text"  name='email' value={formData.email} onChange={handleChange}/><br />
            <label htmlFor="">address</label>
            <input type="text" name='address' value={formData.address} onChange={handleChange} /><br />
            <button>ADD</button>
        </form>
    </div>
  )
}

export default AddDoctor