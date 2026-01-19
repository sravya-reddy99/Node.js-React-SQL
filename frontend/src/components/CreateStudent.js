import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {useNavigate, useParams} from 'react-router-dom'

export default function CreateStudent() {
  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const navigate = useNavigate()
  const {id} = useParams()


  useEffect(() => {
    const getStudent = async () => {
      try {
        if (id) {
          const res = await axios.get(`http://localhost:8081/${id}`)
          setName(res.data.name || "")
          setEmail(res.data.email || "")
        }
      }
      catch(err) {
        console.log(err)
      }
    }
    getStudent()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name || !email) {
      alert("All fields are mandatory")
      return 
    }
    try {
      if (!id) {
        await axios.post("http://localhost:8081/create", {name,email})
      }
      else {
        await axios.put(`http://localhost:8081/update/${id}`, {name,email})
      }
      navigate("/")
    }
    catch (err) {
      console.log(err)
    }
  }

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={handleSubmit}>
          <h2>{id ? "Edit Student" : "Add Student"}</h2>
          <div className='mb-2'>
            <label htmlFor="name">Name</label>
            <input type="text" value={name} placeholder='Enter Name' className='form-control' onChange={(e) => setName(e.target.value)}/>
          </div>
          <div className='mb-2'>
            <label htmlFor='email'>Email</label>
            <input type="email" value={email} placeholder='Enter Email' className='form-control' onChange={(e) => setEmail(e.target.value)}/>
          </div>
          <button className='btn btn-success'>Submit</button>
        </form>
      </div>
    </div>
  )
}