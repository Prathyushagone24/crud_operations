import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {  useNavigate, useParams } from 'react-router-dom'

const EditUser = () => {

    let [editUser,setEditUser]=useState({name:"",Gender:"",email:""})
    let {id}=useParams();

    useEffect(()=>{
      axios.get(`http://localhost:4040/users/${id}`)
      .then(response=>setEditUser(response.data))
    },[])
    
    let users=(e)=>{
      setEditUser({...editUser,[e.target.name]:e.target.value})
    }
    let navigate=useNavigate()

    let edit=(e)=>{
      e.preventDefault()
      axios.put(`http://localhost:4040/users/${id}`,editUser)
      .then(()=>navigate("/"))
    }
    

  return (
    <div>
        <form action=""  id="add" onSubmit={edit}>
        <h1>Edit User Form</h1>
      <div className='ln'>
      <label htmlFor="">Name:</label> &nbsp;
      <input type="text" name="name" id="" placeholder='Edit your name' value={editUser.name} onChange={users}/><br />
      </div>
      <div className="ln">
      <label htmlFor="Gender">Gender:</label> &nbsp;
      <input type="radio" name="Gender" id="Female" value="Female" onChange={users} />Female&nbsp;
      <input type="radio" name="Gender" value="Male" id="Male" onChange={users}/>Male&nbsp;
      <input type="radio" name="Gender" id="Other" value="Other" onChange={users} />Other &nbsp;
      </div>
      <div className="ln">
      <label htmlFor="">Email:</label>&nbsp;
      <input type="email" placeholder='Edit your Email Id' name="email" value={editUser.email} onChange={users}/><br />
      </div>
      <button>AddUser</button>
      </form>
    </div>
  )
}

export default EditUser
