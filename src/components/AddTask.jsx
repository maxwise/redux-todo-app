import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/tasksSlice'

function AddTask() {
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (description.trim() === '') return
    
    dispatch(addTask(description.trim()))
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} className="add-task">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New task description"
      />
      <button type="submit">Add Task</button>
    </form>
  )
}

export default AddTask