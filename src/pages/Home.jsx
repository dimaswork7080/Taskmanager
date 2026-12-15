import { useState } from 'react'
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"

import { useTasks } from '../context/TaskContext';

const PRIORITY_ORDER = { 'Высокий': 3, 'Средний': 2, 'Низкий': 1 };

function Home({
    // tasks, addTask, deleteTask, toggleTask, updateTask
}) {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('newest');
    const [search, setSearch] = useState('');

    const filteredTasks = tasks
        .filter(task => {
            const matchesFilter =
                filter === "hidden" ? task.hidden :
                !task.hidden && (
                    filter === "all" ||
                    (filter === "active" && !task.completed) ||
                    (filter === "completed" && task.completed) ||
                    (filter === "favorites" && task.favorite)
                );
            const matchesSearch = task.title
                .toLowerCase().includes(search.toLowerCase());
            return matchesFilter && matchesSearch;
        })
        .sort((a, b) => {
            if (sort === "oldest") return a.id - b.id;
            if (sort === "priority-desc") {
                return (PRIORITY_ORDER[b.priority] || 0) - (PRIORITY_ORDER[a.priority] || 0) || b.id - a.id;
            }
            if (sort === "priority-asc") {
                return (PRIORITY_ORDER[a.priority] || 0) - (PRIORITY_ORDER[b.priority] || 0) || b.id - a.id;
            }
            return b.id - a.id;
        });

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <TaskForm />
            <div className="search-box">
                <input
                    className="search"
                    type="text"
                    placeholder="Поиск задач"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                {search && (
                    <button
                        type="button"
                        className="search-clear"
                        onClick={() => setSearch('')}
                        aria-label="Очистить поиск"
                    >
                        ×
                    </button>
                )}
            </div>
            <div className="controls">
                <div className="filters">
                    <button className={filter === 'all' ? 'active' : 'btn-secondary'} onClick={() => setFilter('all')}>Все</button>
                    <button className={filter === 'active' ? 'active' : 'btn-secondary'} onClick={() => setFilter('active')}>Активные</button>
                    <button className={filter === 'completed' ? 'active' : 'btn-secondary'} onClick={() => setFilter('completed')}>Завершённые</button>
                    <button className={filter === 'favorites' ? 'active' : 'btn-secondary'} onClick={() => setFilter('favorites')}>Избранные</button>
                    <button className={filter === 'hidden' ? 'active' : 'btn-secondary'} onClick={() => setFilter('hidden')}>Скрытые</button>
                </div>
                <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Сортировка">
                    <option value="newest">Сначала новые</option>
                    <option value="oldest">Сначала старые</option>
                    <option value="priority-desc">Приоритет: сначала высокий</option>
                    <option value="priority-asc">Приоритет: сначала низкий</option>
                </select>
            </div>
            <TaskList
                tasks={filteredTasks}
                // deleteTask={deleteTask}
                // toggleTask={toggleTask}
                // updateTask={updateTask}
            />
        </main>
    )
}

export default Home;