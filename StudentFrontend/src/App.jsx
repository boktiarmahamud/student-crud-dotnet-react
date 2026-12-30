import { useState } from 'react'
import { Provider } from 'react-redux'
import { store } from './app/store'
import StudentForm from './features/students/StudentForm'
import StudentList from './features/students/StudentList'

export default function App() {
    const [editing, setEditing] = useState(null)

    return (
        <Provider store={store}>
            <main className="container">
                <h1>Student Management</h1>
                <StudentForm
                    key={editing?.id ?? 'new'}
                    editing={editing}
                    onDone={() => setEditing(null)}
                />
                <StudentList onEdit={setEditing} />
            </main>
        </Provider>
    )
}