import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

function User() {
    const navigate = useNavigate();
    const [users,setUsers] = useState([]);

    useEffect(()=>{
        getUsers();
    },[]);

    const getUsers = async()=>{
        const response = await axios.get("http://localhost:5000/all");
        setUsers(response.data.user);
    }
    const deleted = async(id)=>{
        await axios.delete(`http://localhost:5000/del/${id}`);
        getUsers()
    }

   
  return (
    <div>
        <table>
            <tr>
                <th>names</th>
                <th>email</th>
                <th>action</th>


            </tr>
            
                {
                    users.map((user)=>(
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                           <button onClick={()=>deleted(user._id)}>delete</button>
                           <button onClick={()=>navigate(`/update/${user._id}`)}>update</button>
                            </td>
                            
                        </tr>
                    ))
                }
        
        </table>
    </div>
  )
}

export default User