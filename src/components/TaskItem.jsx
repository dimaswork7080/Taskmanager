import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({task
    // , deleteTask, toggleTask, updateTask
}) {
    const { deleteTask, toggleTask, toggleFavorite, toggleHidden, updateTask } = useTasks();
    const [newTitle, setNewTitle] = useState(task.title);
    const [newPriority, setNewPriority] = useState(task.priority);
    const [isEditing, setIsEditing] = useState(false);

    function handleSave() {
        if (newTitle.trim() === "") return;
        updateTask(task.id, newTitle, newPriority);
        setIsEditing(false);
    }

    return (
        <div className="task-item">
            {isEditing ? (
                <>
                    <div className="task-item-left">
                        <input
                            className="task-edit-input"
                            value={newTitle}
                            onChange={e => setNewTitle(e.target.value)}
                        />
                        <select value={newPriority} onChange={e => setNewPriority(e.target.value)}>
                            <option value="Низкий">Низкий</option>
                            <option value="Средний">Средний</option>
                            <option value="Высокий">Высокий</option>
                        </select>
                    </div>
                    <div className="task-item-right">
                        <button type="button" onClick={handleSave}>Сохранить</button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => {
                                setNewTitle(task.title);
                                setNewPriority(task.priority);
                                setIsEditing(false);
                            }}
                        >
                            Отмена
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <div className="task-item-left">
                        <span className={`priority ${task.priority}`}>{task.priority}</span>
                        <span className={`task-title ${task.completed ? "completed" : ""}`}>{task.title}</span>
                    </div>
                    <div className="task-item-right">
                        <button
                            type="button"
                            className={`btn-icon ${task.favorite ? "active" : ""}`}
                            onClick={() => toggleFavorite(task.id)}
                            title={task.favorite ? "Убрать из избранного" : "В избранное"}
                            aria-label={task.favorite ? "Убрать из избранного" : "В избранное"}
                        >
                            {task.favorite ? "★" : "☆"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => toggleHidden(task.id)}>
                            {task.hidden ? "Показать" : "Скрыть"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => setIsEditing(true)}>Изменить</button>
                        <button
                            type="button"
                            className={task.completed ? "btn-secondary" : ""}
                            onClick={() => toggleTask(task.id)}
                        >
                            {task.completed ? "Вернуть" : "Готово"}
                        </button>
                        <button type="button" className="btn-danger" onClick={() => deleteTask(task.id)}>Удалить</button>
                    </div>
                </>
            )}

        </div>
    )
}

export default TaskItem;