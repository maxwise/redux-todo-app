import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setFilter } from '../redux/tasksSlice'
import Task from './Task'

function ListTask() {
  const { tasks, filter } = useSelector((state) => state.tasks)
  const dispatch = useDispatch()

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone
    if (filter === 'not') return !task.isDone
    return true
  })

  const doneCount = tasks.filter(t => t.isDone).length
  const totalCount = tasks.length

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Done', value: 'done' },
    { label: 'Not Done', value: 'not' }
  ]

  return (
    <div>
      <div className="filter-buttons">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => dispatch(setFilter(f.value))}
            className={`filter-btn ${filter === f.value ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎉</div>
          <p>No tasks found for this filter.</p>
        </div>
      ) : (
        <ul className="tasks-list">
          {filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}

      <div className="stats">
        {totalCount > 0 && (
          <>
            {doneCount} of {totalCount} tasks completed
            {doneCount === totalCount && totalCount > 0 && " 🎉"}
          </>
        )}
      </div>
    </div>
  )
}

export default ListTask