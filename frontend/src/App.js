// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import { FaTrash } from 'react-icons/fa'; // FaTrash is the trash icon

const API_URL = 'http://localhost:8000/api';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const fetchTasks = async () => {
        try {
            const response = await axios.get(`${API_URL}/tasks/`);
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        try {
            const response = await axios.post(`${API_URL}/tasks/`, { title: newTaskTitle });
            setTasks([response.data, ...tasks]);
            setNewTaskTitle('');
        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    const handleToggleTask = async (task) => {
        try {
            const response = await axios.patch(`${API_URL}/tasks/${task.id}/`, { is_done: !task.is_done });
            setTasks(tasks.map(t => t.id === task.id ? response.data : t));
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    // --- NEW: Function to handle deleting a task ---
    const handleDeleteTask = async (taskId) => {
        try {
            await axios.delete(`${API_URL}/tasks/${taskId}/`);
            // Filter out the deleted task from the state
            setTasks(tasks.filter(task => task.id !== taskId));
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    return (
        <div className="app-container">
            <h1>Todo List</h1>
            <form onSubmit={handleAddTask} className="task-form">
                <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a new task..."
                />
                <button type="submit">Add Task</button>
            </form>

            {/* --- NEW: Add a message when there are no tasks --- */}
            {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#888' }}>You have no tasks! Add one to get started.</p>}
            
            <ul className="task-list">
                {tasks.map(task => (
                    <li key={task.id} className={task.is_done ? 'done' : ''}>
                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={task.is_done}
                                onChange={() => handleToggleTask(task)}
                            />
                            <span className="slider"></span>
                        </label>
                        <span className="task-title">{task.title}</span>
                        
                        {/* --- NEW: Delete button --- */}
                        <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">
                            <FaTrash /> {/* This is a simple "X" character */}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// --- NEW: Add a style for the delete button to your App.css ---
// (We can add it here in the JS for simplicity or in App.css)
const styles = `
.delete-btn {
    margin-left: auto; /* Pushes the button to the far right */
    background: none;
    border: none;
    color: #ff4d4f;
    font-size: 24px;
    cursor: pointer;
    padding: 0 5px;
    opacity: 0.5;
    transition: opacity 0.3s ease;
}

.task-list li:hover .delete-btn {
    opacity: 1; /* Show button on hover */
}
`;

// Inject styles into the document head
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);


export default App;