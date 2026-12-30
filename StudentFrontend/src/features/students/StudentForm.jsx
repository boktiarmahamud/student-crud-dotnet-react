import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addStudent, editStudent } from './studentSlice'


const emptyForm = { name: '', roll: '', class: '', age: '', phone: '' }

export default function StudentForm({ editing, onDone }) {
    const dispatch = useDispatch()
    const [form, setForm] = useState(editing ?? emptyForm)
    const [error, setError] = useState('')

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            const student = { ...form, age: Number(form.age) }
            await dispatch(editing ? editStudent(student) : addStudent(student)).unwrap()
            setForm(emptyForm)
            onDone()
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} maxLength={100} required />
            <input name="roll" placeholder="Roll" value={form.roll} onChange={handleChange} maxLength={20} required />
            <input name="class" placeholder="Class" value={form.class} onChange={handleChange} maxLength={20} required />
            <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} min={3} max={100} required />
            <input name="phone" type="tel" placeholder="Phone" value={form.phone} onChange={handleChange} maxLength={20} required />
            <button type="submit">{editing ? 'Update' : 'Add'} Student</button>
            {editing && <button type="button" onClick={onDone}>Cancel</button>}
            {error && <p>{error}</p>}
        </form>
    )
}