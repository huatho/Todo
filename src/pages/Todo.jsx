import { useRef, useState } from 'react';
import Task from '../components/Task';

function TodoBoard() {
  const [taskName, setTaskName] = useState('');
  const [listTask, setListTask] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const nextTaskId = useRef(0);

  const numberItemsLeft = listTask.filter((item) => !item.completed).length;
  const allTasksCompleted = listTask.length > 0 && listTask.every((item) => item.completed);
  const activeFilterClass = 'border border-[#ce4646] px-2 py-1 transition hover:border-[#db7676]';
  const filterClass = 'border border-transparent px-2 py-1 transition hover:border-[#db7676]';

  const handleEnterKeyPress = (event) => {
    if (event.key === 'Enter' && taskName.trim()) {
      setListTask((tasks) => [
        ...tasks,
        { id: nextTaskId.current++, name: taskName.trim(), completed: false },
      ]);
      setTaskName('');
    }
  };

  const handleCheck = (taskId) => {
    setListTask((tasks) =>
      tasks.map((item) => (item.id === taskId ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleDelete = (taskId) => {
    setListTask((tasks) => tasks.filter((item) => item.id !== taskId));
  };

  const handleDoubleClick = (taskId) => {
    setEditingTaskId(taskId);
  };

  const handleEdit = (taskId, name) => {
    const trimmedName = name.trim();

    if (trimmedName) {
      setListTask((tasks) =>
        tasks.map((item) => (item.id === taskId ? { ...item, name: trimmedName } : item))
      );
    }
    setEditingTaskId(null);
  };

  const handleToggleAll = () => {
    setListTask((tasks) => tasks.map((item) => ({ ...item, completed: !allTasksCompleted })));
  };

  const handleClearCompleted = () => {
    setListTask((tasks) => tasks.filter((item) => !item.completed));
  };

  const visibleTasks = listTask.filter(
    (item) => filter === 'all' || (filter === 'active' ? !item.completed : item.completed)
  );

  return (
    <section className="mx-auto w-full max-w-xl">
      <h1 className="mb-6 text-center text-7xl font-thin leading-none text-[#b83f45]/25 sm:text-8xl">
        todos
      </h1>

      <div className="bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.2),0_25px_50px_0_rgba(0,0,0,0.1)]">
        <div className="relative">
          <button
            aria-label={allTasksCompleted ? 'Mark all as active' : 'Mark all as complete'}
            className="absolute left-0 top-0 grid h-full w-14 place-items-center text-2xl text-[#e6e6e6] transition"
            type="button"
            onClick={handleToggleAll}
          >
            &rsaquo;
          </button>

          <input
            onChange={(event) => setTaskName(event.target.value)}
            value={taskName}
            onKeyDown={handleEnterKeyPress}
            aria-label="New todo"
            className="h-16 w-full border-0 py-4 pl-14 pr-4 text-2xl font-light text-[#4d4d4d] shadow-[inset_0_-2px_1px_rgba(0,0,0,0.03)] outline-none placeholder:text-[#949494]"
            placeholder="What needs to be done?"
          />
        </div>

        <ul className="border-t border-[#e6e6e6]">
          {visibleTasks.map((task) => {
            if (editingTaskId === task.id) {
              return (
                <li
                  key={task.id}
                  className="group relative min-h-14 border-b border-[#ededed] text-2xl last:border-b-0"
                >
                  <input
                    aria-label="Edit todo"
                    className="ml-14 h-14 w-[calc(100%-3.5rem)] border border-[#999] px-4 text-2xl font-light text-[#4d4d4d] shadow-[inset_0_-1px_5px_rgba(0,0,0,0.2)] outline-none"
                    defaultValue={task.name}
                    onBlur={(event) => handleEdit(task.id, event.target.value)}
                  />
                </li>
              );
            }
            return (
              <Task
                key={task.id}
                task={task}
                handleCheck={handleCheck}
                handleDelete={handleDelete}
                handleDoubleClick={handleDoubleClick}
              />
            );
          })}
        </ul>

        <footer className="relative flex min-h-11 flex-col gap-3 border-t border-[#e6e6e6] px-4 py-3 text-sm text-[#777] shadow-[0_1px_1px_rgba(0,0,0,0.2),0_8px_0_-3px_#f6f6f6,0_9px_1px_-3px_rgba(0,0,0,0.2),0_16px_0_-6px_#f6f6f6,0_17px_2px_-6px_rgba(0,0,0,0.2)] sm:flex-row sm:items-center sm:justify-between">
          <span className="whitespace-nowrap">
            <strong>{numberItemsLeft}</strong> items left
          </span>

          <div className="flex justify-center gap-1">
            <button
              className={filter === 'all' ? activeFilterClass : filterClass}
              type="button"
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              onClick={() => setFilter('active')}
              className={filter === 'active' ? activeFilterClass : filterClass}
              type="button"
            >
              Active
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={filter === 'completed' ? activeFilterClass : filterClass}
              type="button"
            >
              Completed
            </button>
          </div>

          <button
            className="text-left transition hover:underline sm:text-right"
            type="button"
            onClick={handleClearCompleted}
          >
            Clear completed
          </button>
        </footer>
      </div>
    </section>
  );
}

export default function Todo() {
  return (
    <main className="min-h-screen bg-[#f5f5f5] px-4 py-10 text-[#4d4d4d] sm:px-6">
      <div className="space-y-16">
        <TodoBoard />
        <TodoBoard />
      </div>
    </main>
  );
}
