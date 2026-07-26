import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddPatient() {

    const navigate = useNavigate();
    const[formData,setFormData] = useState({
        name:'',
        email:'',
        age:'',
        disease:''
    });

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value

        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        const confirm = await axios.post('http://localhost:5000/patient',formData);

        const data = confirm.data;

        if(data.message =="email already used"){
            alert("email already used");
        }
        else{
           navigate('/patient')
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
            <button type='submit'>ADD</button>
            </form> 
    </div>
  )
}

export default AddPatient