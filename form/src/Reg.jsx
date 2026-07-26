import axios from 'axios';
import React, { useState } from 'react'

function Reg() {
   

   
    const [formData,setFormData] = useState({
        name:'',
        email:'',
        password:'',
        confirm:''
    });

    const handleChange = (e)=>{

         setFormData({
         ...formData,
         
        [e.target.name]:e.target.value,
    })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        const add = await axios.post("http://localhost:5000/reg",formData);

        const collect = add.data;

        if(collect.message =="email already used use another"){
            alert('email already used use another');
        }
        else if(collect.message == "password is too short use another"){
            alert('password is too short use another');
        }
        else if( collect.message =="please enter same passwords"){
            alert('please enter same passwords');
        }
        else{
           alert('registration');
        }
    }

   
  return (
    <div>
     <form action=""onSubmit={handleSubmit}>
        <label htmlFor="">name</label>
        <input type="text"  name='name' value={formData.name} onChange={handleChange}/>
        <label htmlFor="">email</label>
        <input type="text" name='email' value={formData.email} onChange={handleChange}/>
        <label htmlFor="">password</label>
        <input type="text"  name='password' value={formData.password} onChange={handleChange}/>
        <label htmlFor="">confirm</label>
        <input type="text" name='confirm' value={formData.confirm} onChange={handleChange}/>
        <button type='submit'>submit</button>
     </form>
    </div>
  )
}

export default Reg