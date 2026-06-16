import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('myTasks')
    return saved? JSON.parse(saved) : []
  })

  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('myTasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (input.trim()!== '') {
      setTasks([...tasks, { id: Date.now(), text: input, done: false }])
      setInput('')
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id? {...task, done:!task.done } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id!== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="app">
      <h1>My Task Manager</h1>

      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="tasks">
        {tasks.map(task => (
          <div key={task.id} className={`task ${task.done? 'done' : ''}`}>
            <span onClick={() => toggleTask(task.id)}>
              {task.done? '[✓]' : '[ ]'} {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>

      {tasks.length === 0 && <p>No tasks yet. Add one above!</p>}
    </div>
  )
}

export default App