import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, editTask } from '../redux/tasksSlice'

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editDescription, setEditDescription] = useState(task.description)
  const dispatch = useDispatch()

  const handleToggle = () => dispatch(toggleTask(task.id))

  const handleEdit = () => {
    if (isEditing) {
      if (editDescription.trim() !== '') {
        dispatch(editTask({ id: task.id, description: editDescription.trim() }))
      }
      setIsEditing(false)
    } else {
      setEditDescription(task.description)
      setIsEditing(true)
    }
  }

  const handleCancel = () => {
    setEditDescription(task.description)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEdit()
    else if (e.key === 'Escape') handleCancel()
  }

  return (
    <li className={`task-item ${task.isDone ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        className="task-checkbox"
      />

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className={`task-description ${task.isDone ? 'done' : ''}`}>
            {task.description}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="save-btn" disabled={editDescription.trim() === ''}>Save</button>
            <button onClick={handleCancel} className="cancel-btn">Cancel</button>
          </>
        ) : (
          <button onClick={handleEdit} className="edit-btn">Edit</button>
        )}
      </div>
    </li>
  )
}

export default Task