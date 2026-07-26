import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function UpDoctor() {

    const {id} = useParams();
    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        name:'',
        email:'',
        address:''
    });

    useEffect(()=>{
        getDoctor();
    },[]);

    const getDoctor = async()=>{
        const response = await axios.get(`http://localhost:5000/getDoctor/${id}`)
        setFormData(response.data.doctor)
    }

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        const response = await axios.put(`http://localhost:5000/putDoctor/${id}`,formData);

        const data = response.data;

        if(data.message == 'email already taken'){
            alert('email already taken');
        }
        else{
            navigate('/doctor')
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

export default UpDoctor