import axios from 'axios'
import { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'

export default function Student() {
    const [students, setStudents] = useState([])

    useEffect(() => {
        const getStudents = async () => {
            const res = await axios.get("http://localhost:8081/")
            setStudents(res.data)
        }
        try {
            getStudents()
        }
        catch(err) {
            console.log(err)
        }
    }, [])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8081/delete/${id}`)
            const filteredStudents = students.filter(s => s.id !== id)
            setStudents(filteredStudents)
        }
        catch(err) {
            console.log(err)
        }
    }

    return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded'>
            <Link to="/create" className='btn btn-success'>Add +</Link>
            <table className='table'>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(stud => {
                        return (<tr key = {stud.id}>
                            <td>{stud.id}</td>
                            <td>{stud.name}</td>
                            <td>{stud.email}</td>
                            <td>
                                <Link to={`/edit/${stud.id}`} className='btn btn-primary mx-2'>Update</Link>
                                <button className='btn btn-danger' onClick={() => handleDelete(stud.id)}>Delete</button> 
                            </td>
                        </tr>)
                    })}
                </tbody>
            </table>
        </div>
    </div>
  )
}
