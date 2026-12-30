import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as api from '../../api/studentApi'

export const fetchStudents = createAsyncThunk('students/fetch', async () =>
    (await api.getStudents()).data
)
export const addStudent = createAsyncThunk('students/add', async (student) =>
    (await api.createStudent(student)).data
)
export const editStudent = createAsyncThunk('students/edit', async (student) => {
    await api.updateStudent(student.id, student) // API returns 204, no body
    return student
})
export const removeStudent = createAsyncThunk('students/remove', async (id) => {
    await api.deleteStudent(id)
    return id
})

const studentSlice = createSlice({
    name: 'students',
    initialState: { items: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudents.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(addStudent.fulfilled, (state, action) => {
                state.items.push(action.payload)
            })
            .addCase(editStudent.fulfilled, (state, action) => {
                const i = state.items.findIndex((s) => s.id === action.payload.id)
                if (i !== -1) state.items[i] = action.payload
            })
            .addCase(removeStudent.fulfilled, (state, action) => {
                state.items = state.items.filter((s) => s.id !== action.payload)
            })
    },
})

export default studentSlice.reducer