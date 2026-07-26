import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
function Login() {

    const navigate = useNavigate();
    const [formData,setFormData] = useState({
        name:'',
        email:''
    });

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });


    }


    const handleSubmit  = async(e)=>{
        
        e.preventDefault();

        const response = await axios.post('http://localhost:5000/login',formData);

        const data = response.data;

        if(data.message =="use the correct credentials"){
            alert("incorrect credentials");
        }
        else if(data.message == "incorrect credentials"){
            alert("incorrect credentials");
        }
        else{
            alert("login successfully");
            navigate('/all')
        }

    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">name</label>
            <input type="text" name='email' value={formData.email} onChange={handleChange}/>
            <label htmlFor="">password</label>
            <input type="text" name='password' value={formData.password} onChange={handleChange} />
            <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default Login