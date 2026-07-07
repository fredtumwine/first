import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios'
function Update() {

    const {id} = useParams();
    const navigate = useNavigate();

    const [user,setUser]  = useState({
        name:'',
        email:'',
        role:''
    });

    useEffect(()=>{
        getUser(id);
    },[])

    const getUser = async()=>{
        const res = await axios.get(`http://localhost:3000/all/${id}`)
        setUser(res.data.user)
    }
      

    const handleChange = (e)=>{
        setUser({
            ...user,
            [e.target.name]:e.target.value,
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        await axios.put(`http://localhost:3000/put/${id}`,
            user
        )
        navigate('/admin')
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" name='name' value={user.name} onChange={handleChange} /><br />
            <input type="text"  name='email' value={user.email} onChange={handleChange}/><br />
            <input type="text" name='role' value={user.role} onChange={handleChange} /><br />
            <button type='submit'>update</button>
            
        </form>
    </div>
  )
}

export default Update