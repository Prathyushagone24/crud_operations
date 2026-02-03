import React, { useEffect, useState } from 'react'

const Pagination = () => {

    let [comments,setComments]=useState([])
    let [currentPage,setCurrentPage]=useState(1)

    let recordsPerPage=10;
    let totalPages=Math.ceil(comments.length/recordsPerPage);

    useEffect(()=>{
          fetch("https://jsonplaceholder.typicode.com/comments")
          .then(res=>res.json()).then(data=>setComments(data))
          .catch(err=>console.log(err)
          )
          console.log(comments)
    },[])

    let getCurrentUsers=()=>{
      let firstIndex=(currentPage-1)*recordsPerPage;
      let lastIndex=firstIndex+recordsPerPage;
      return comments.slice(firstIndex,lastIndex)
    }

    let pages=()=>{
      if(currentPage<totalPages)
      {
        setCurrentPage(currentPage+1);
      }
    }

    let prevPage=()=>{
      if(currentPage>1)
        setCurrentPage(currentPage-1)
    }
  return (
    <div className='table-wrapper'>
      <table border={1}>
        <thead>
            <tr>
                <th>id</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            {getCurrentUsers().map(comment=>{
                return(
                    <tr key={comment.id}>
                    <td>{comment.id}</td>
                    <td>{comment.name}</td>
                    <td>{comment.email}</td>
                </tr>
                )
            })}
        </tbody>
      </table>
      <button onClick={prevPage} disabled={currentPage===1} >Previous</button>
      <button>{currentPage} of {totalPages}</button>
      <button onClick={pages} disabled={currentPage===50} >Next</button>
    </div>
  )
}

export default Pagination
