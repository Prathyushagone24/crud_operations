import React from 'react'
import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom'
import GetUsers from './pages/GetUsers'
import ErrorPage from './pages/ErrorPage'
import AddUsers from './pages/AddUsers'
import EditUser from './pages/EditUser'
import Pagination from './Pagination'
import Weather from './Weather'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/add' element={<AddUsers/>}/>
        <Route path="/edit/:id" element={<EditUser/>}/>
        <Route path="/" element={<GetUsers/>}></Route>
        <Route path="*" element={<Navigate to="/pagenotfound" />}></Route>
        <Route path="/pagenotfound" element={<ErrorPage/>}></Route>
      </Routes>
      </BrowserRouter>
      <Pagination/>
      <Weather/>
    </div>
  )
}

export default App
