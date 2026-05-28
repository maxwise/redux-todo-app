import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [
    { id: 1, description: "Learn Redux fundamentals", isDone: false },
    { id: 2, description: "Build a Todo app with Redux", isDone: true },
    { id: 3, description: "Master React hooks", isDone: false }
  ],
  filter: 'all'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        description: action.payload,
        isDone: false
      }
      state.tasks.push(newTask)
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload)
      if (task) task.isDone = !task.isDone
    },
    editTask: (state, action) => {
      const { id, description } = action.payload
      const task = state.tasks.find(t => t.id === id)
      if (task) task.description = description
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    }
  }
})

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions
export default tasksSlice.reducer