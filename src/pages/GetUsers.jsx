import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const GetUsers = () => {
    let [users,setUsers]= useState([])
    let api_id ="http://localhost:4040/users"

    let getUser =()=>{
        axios.get(api_id)
        .then(res=>{
            console.log(res.data)
            setUsers(res.data)
        })
    }

    useEffect(()=>{
        getUser()
    },[])

    let deletee=(id)=>{
        console.log(id)
        axios.delete(`${api_id}/${id}`)
        .then(()=>{
            axios.get("api_id")
            .then(()=>getUser()).catch(err=>console.log(err))
            // .then(res=>setUsers(res.data))
            //    using filter method to reload data after deleting
            //    .then(()=> setUsers(prevUsers.filter(user=> user.id!==id)),)
        })
    }

    let navigate=useNavigate()

    let updatee=(id)=>{
        console.log(id);
        axios.get(`${api_id}/${id}`)
        .then(()=>navigate(`/edit/${id}`))
    }
    
    let theadDetails=["id","Name","Gender","Email","Operations"]

  return (
    <div>
      <h1 style={{marginLeft:"120px",marginTop:"20px"}}>Welcome to Crud Operations</h1>
      <button onClick={()=>navigate("/add")} id="btn">Add+</button><br /><br />
      {/* <NavLink to="/add"><button >Add+</button></NavLink><br /><br /> */}
      <table border={1}>
        <thead>
            <tr>
                {theadDetails.map((detail,index)=><th key={index}>{detail}</th>)}
            </tr>
        </thead>
        <tbody>
                {users.map((user,index)=>{
                    return(
                         <tr key={user.id}>
                            <td>{index+1}</td>
                            <td>{user.name}</td>
                            <td>{user.Gender}</td>
                            <td>{user.email}</td>
                            <td><button onClick={()=>updatee(user.id)}>Edit</button><button onClick={()=>deletee(user.id)}>Delete</button></td>
                         </tr>
                    )
                })}
        </tbody>
      </table>
      <br />
    </div>
  )
}

export default GetUsers
