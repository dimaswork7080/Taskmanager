import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({task
    // , deleteTask, toggleTask, updateTask
}) {
    const {deleteTask, toggleTask, updateTask} = useTasks();
    const [newTitle, setNewTitle] = useState(task.title);
    const [isEditing, setIsEditing] = useState(false);

    function handleSave() {
        if (newTitle.trim() === "") return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    return (
        <div className="task-item">
            {isEditing ? (
                <>
                    <div>
                        <input value={newTitle} onChange={e => setNewTitle(e.target.value)} />
                    </div>
                    <div>
                        <button onClick={handleSave}>Сохранить</button>
                        <button onClick={() => {
                            setNewTitle(task.title);
                            setIsEditing(false);
                        }}>Отмена</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="task-item-left">
                        <span className={`priority ${task.priority}`}>{task.priority}</span>
                        <span className={task.completed ? "completed" : ""}>{task.title}</span>
                    </div>
                    <div className="task-item-right">
                        <button onClick={() => setIsEditing(true)}>Изменить</button>
                        <button onClick={() => toggleTask(task.id)}>
                            {task.completed ? "Вернуть" : "Готово"}
                        </button>
                        <button onClick={() => deleteTask(task.id)}>Удалить</button>
                    </div>
                </>
            )}

        </div>
    )
}

export default TaskItem;