import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddUsers = () => {

    let [users,setUsers]=useState({name:"",Gender:"",email:""})

    let updateValues=(e)=>{
        setUsers({...users,[e.target.name]:e.target.value})
    }
    console.log(users);

    let navigate=useNavigate()

    function addUsers(e){
      e.preventDefault()
      axios.post("http://localhost:4040/users",users)
      .then(()=>navigate("/")).catch(err=>console.log(err))
    }
    
  return (
      <form action="" onSubmit={addUsers} id="add">
        <h1>User Form</h1>
      <div className='ln'>
      <label htmlFor="">Name:</label> &nbsp;
      <input type="text" name="name" id="" placeholder='Enter your name' onChange={updateValues}/><br />
      </div>
      <div className="ln">
        <label htmlFor="Gender">Gender:</label> &nbsp;
      <input type="radio" name="Gender" value="Female" id="Female" onChange={updateValues}/>Female&nbsp;
      <input type="radio" name="Gender" value="Male" id="Male" onChange={updateValues}/>Male&nbsp;
      <input type="radio" name="Gender" id="Other" value="Other" onChange={updateValues} />Other &nbsp;
      </div>
      <div className="ln">
      <label htmlFor="">Email:</label>&nbsp;
      <input type="email" placeholder='Enter your Email Id' name="email" onChange={updateValues}/><br />
      </div>
      <button>AddUser</button>
      </form>
  )
}

export default AddUsers
