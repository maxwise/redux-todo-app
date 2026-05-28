import React from 'react'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="app-container">
      <div className="header">
        <h1>📝 Redux Todo</h1>
        <p>Manage your tasks with Redux</p>
      </div>
      
      <div className="content">
        <AddTask />
        <ListTask />
      </div>
    </div>
  )
}

export default App