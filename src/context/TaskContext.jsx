import { createContext, useContext, useState, useEffect } from "react";
const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, priority) {
        const newTask = {
            id: Date.now(),
            title: title,
            priority: priority,
            completed: false,
            favorite: false,
            hidden: false
        };
        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    function toggleField(id, field) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, [field]: !task[field] } : task
        ));
    }

    const toggleTask = (id) => toggleField(id, "completed");
    const toggleFavorite = (id) => toggleField(id, "favorite");
    const toggleHidden = (id) => toggleField(id, "hidden");

    function updateTask(id, newTitle, newPriority) {
        setTasks(tasks.map(task => task.id === id ?
            { ...task, title: newTitle, priority: newPriority ?? task.priority } : task
        ));
    }

    return (
        <TaskContext.Provider value={{
            tasks
            , addTask
            , deleteTask
            , toggleTask
            , toggleFavorite
            , toggleHidden
            , updateTask
        }}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTasks() {
    return useContext(TaskContext);
}