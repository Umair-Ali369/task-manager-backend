const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

// MEMORY FOR TASK STROGAE
let tasks = [] 

// GET TASKS
app.get("/api/tasks", (req, res) => {
    res.json(tasks)
})

// ADD TASKS 
app.post("/api/tasks", (req, res) => {
    const { title } = req.body
    if(!title) return res.status(400).json({Message : "Task is required!"})
    const newTask = { id : Date.now() , title}
    tasks.push(newTask)
    res.status(201).json({
        Message : "Task Added Succesfully",
        newTask
    })
})

// DELETE TASK 
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params
    tasks = tasks.filter((task) => task.id != id)
    res.json("Task Deleted")
})



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})