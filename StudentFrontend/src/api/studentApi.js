import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.response.use(
    (res) => res,
    (error) => {
        const errors = error.response?.data?.errors
        if (errors) error.message = Object.values(errors).flat().join(' ')
        else if (!error.response) error.message = 'Cannot reach the server.'
        return Promise.reject(error)
    }
)

export const getStudents = () => api.get('/Students')
export const createStudent = (student) => api.post('/Students', student)
export const updateStudent = (id, student) => api.put(`/Students/${id}`, student)
export const deleteStudent = (id) => api.delete(`/Students/${id}`)