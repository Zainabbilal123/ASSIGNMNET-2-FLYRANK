const express = require('express')
const database = require("better-sqlite3")
const app = express();
const port = 3000

app.use(express.json())
// connect SQLITE database
const db = new database("task.db")
// create task table
db.prepare(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        done INTEGER NOT NULL DEFAULT 0
    )
`).run();
// insert example task only if the array is empty
const taskcount = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();
if (taskcount.count === 0) {
    insertTask = db.prepare(`
        INSERT INTO tasks (title, done)
        VALUES (?, ?)
    `);
    insertTask.run("Study Node.js", 0);
    insertTask.run("Complete assignment", 1);
    insertTask.run("Watch backend lecture", 0);

    console.log("3 example tasks inserted.");
}
// get all task
app.get("/tasks",(req,res)=>{
    const tasks = db.prepare("select * from tasks").all()
    const formattedTasks = tasks.map(task => ({
        id: task.id,
        title: task.title,
        done: Boolean(task.done)
    }));

    res.status(200).json(formattedTasks);
})
// get task by ID
app.get("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = db.prepare(`
        SELECT * FROM tasks
        WHERE id = ?
    `).get(id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    const formattedTask = {
        id: task.id,
        title: task.title,
        done: Boolean(task.done)
    };

    res.status(200).json(formattedTask);
});
// post create new task
app.post("/tasks",(req,res) => {
    const {title} = req.body;
    // check id title is provided
    if (!title || title.trim() === "") {
        return res.status(400).json({
            error: "title is required"
        });
    }
    // Insert task into database
    const result = db.prepare(`
        INSERT INTO tasks (title, done)
        VALUES (?, ?)
    `).run(title.trim(), 0);

    // Get the newly created task
    const newTask = db.prepare(`
        SELECT * FROM tasks
        WHERE id = ?
    `).get(result.lastInsertRowid);

    const formattedTask = {
        id: newTask.id,
        title: newTask.title,
        done: Boolean(newTask.done)
    };
    res.status(201).json(formattedTask);
})
app.put("/tasks/:id",( req,res) => {
    const id = parseInt(req.params.id);

    const { title, done } = req.body;

    // Check if task exists
    const task = db.prepare(`
        SELECT * FROM tasks
        WHERE id = ?
    `).get(id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    // Validate title
    if (!title || title.trim() === "") {
        return res.status(400)
        error: "title is required"
    }


// Update task in database
db.prepare(`
    UPDATE tasks
    SET title = ?, done = ?
    WHERE id = ?
`).run(title.trim(), done ? 1 : 0, id);

// Get updated task
const updatedTask = db.prepare(`
    SELECT * FROM tasks
    WHERE id = ?
`).get(id);
const formattedTask = {
    id: updatedTask.id,
    title: updatedTask.title,
    done: Boolean(updatedTask.done)
};

res.status(200).json(formattedTask);
});
// DELETE A TASK 
app.delete("/tasks/:id", (req,res) => {

    const id = parseInt(req.params.id);

    // Check if task exists
    const task = db.prepare(`
        SELECT * FROM tasks
        WHERE id = ?
    `).get(id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    // Delete task from database
    db.prepare(`
        DELETE FROM tasks
        WHERE id = ?
        `).run(id);

    res.status(200).json({
        message: "Task deleted successfully"
    });
})
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
