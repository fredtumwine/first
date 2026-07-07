import React, { useEffect, useState } from 'react'

import axios from'axios'
import { useNavigate } from 'react-router-dom';


function Admin() {
 
    const navigate = useNavigate()
const [users,setUsers] = useState([]);
const name = localStorage.getItem('name')
useEffect(()=>{
    getUser();
},[])

const getUser = async()=>{
    const res = await axios.get('http://localhost:3000/all')
    setUsers(res.data.users)
}
const del = async(id)=>{
    await axios.delete(`http://localhost:3000/del/${id}`)
    getUser();
}

  return (
    <div>
        {name}
        <table>
            <tr>
                <td>names</td>
                <td>email</td>
                <td>action</td>
            </tr>
            {
                users.map((user)=>(
                    <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                            <button onClick={()=>del(user._id)}>delete</button>
                            <button onClick={()=>navigate(`/update/${user._id}`)}>update</button>
                        </td>

                        </tr>
                ))
            }
        </table>
    </div>
  )
}

export default Admin