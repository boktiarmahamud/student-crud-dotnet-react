import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchStudents, removeStudent } from './studentSlice'

export default function StudentList({ onEdit }) {
    const dispatch = useDispatch()
    const { items, loading, error } = useSelector((state) => state.students)

    useEffect(() => {
        dispatch(fetchStudents())
    }, [dispatch])

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this student?')) return
        try {
            await dispatch(removeStudent(id)).unwrap()
            onEdit(null) // close the edit form
        } catch (err) {
            window.alert(err.message)
        }
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>
    if (items.length === 0) return <p>No students found.</p>

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Roll</th>
                    <th>Class</th>
                    <th>Age</th>
                    <th>Phone</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {items.map((student) => (
                    <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.roll}</td>
                        <td>{student.class}</td>
                        <td>{student.age}</td>
                        <td>{student.phone}</td>
                        <td>
                            <button onClick={() => onEdit(student)}>Edit</button>
                            <button onClick={() => handleDelete(student.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}