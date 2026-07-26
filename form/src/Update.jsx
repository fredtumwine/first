import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import axios from 'axios'

function Update() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [formData,setFormData] = useState({
        name:'',
        email:''
    });

    useEffect(()=>{
        getuser();
    },[]);
    const getuser = async()=>{
        const res = await axios.get(`http://localhost:5000/all/${id}`)
        setFormData(res.data.user);
    }
    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();

        const response = await axios.put(`http://localhost:5000/put/${id}`,
            formData
        );
        const data = response.data;
        if(data.message =="email already used"){
            alert("email already used");
        }
        else{
            navigate('/user');
        }
    }
  return (
    <div>
        <form action=""onSubmit={handleSubmit}>
            <label htmlFor="" >name</label>
            <input type="text" name='name' value={formData.name} onChange={handleChange}/><br />
            <label htmlFor="">email</label>
            <input type="text" name='email' value={formData.email}onChange={handleChange} />
            <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default Update