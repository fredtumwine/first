import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function Reg() {
   
   const navigate = useNavigate()
    const [formData,setFormData] = useState({
      email:'',
     password:''
       
    })

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        })
    }
        const handleSubmit = async(e)=>{
            e.preventDefault();

            const res = await fetch('http://localhost:3000/login',{
                method:'POST',
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify(formData)
            })

            const data = await res.json();

            if(data.role =='admin'){
              localStorage.setItem('name',data.name);
             navigate('/admin')


            }
            else if(data.role=='user'){
              
          navigate('/user')
            }
            
            else{
                alert('incorrect details');
            }
        }
    
  return (
    <div>
        <form action=""onSubmit={handleSubmit}>
         <h1>create account</h1>
         
         <input type="text" placeholder='email'name='email' value={formData.email} onChange={handleChange} /><br />   
    <input type="text"placeholder='confirm your password'  name='password' value={formData.password} onChange={handleChange}/><br />  
         <button type='submit'>signup</button> 

        </form>
    </div>
  )
}

export default Reg