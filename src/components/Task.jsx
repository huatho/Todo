export default function Task({ task, handleCheck, handleDelete, handleDoubleClick }) {
  const taskLabelClass = task.completed ? 'text-[#d9d9d9] line-through' : 'text-[#4d4d4d]';

  return (
    <li
      className="group relative min-h-14 border-b border-[#ededed] text-2xl last:border-b-0"
      onDoubleClick={() => handleDoubleClick(task.id)}
    >
      <div className="flex min-h-14 items-center">
        <input
          aria-label={`Toggle ${task.name}`}
          checked={task.completed}
          className="peer h-10 w-14 cursor-pointer appearance-none"
          type="checkbox"
          readOnly
          onChange={() => handleCheck(task.id)}
        />
        <span className="pointer-events-none absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-[#ededed] text-lg text-transparent peer-checked:border-[#bddad5] peer-checked:text-[#5dc2af]">
          &#10003;
        </span>
        <label
          className={`flex-1 break-words py-3 pr-12 font-light leading-tight transition ${taskLabelClass}`}
        >
          {task.name}
        </label>
        <button
          onClick={() => handleDelete(task.id)}
          aria-label={`Delete ${task.name}`}
          className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 text-3xl font-light leading-none text-[#cc9a9a] transition hover:text-[#af5b5e] group-hover:block"
          type="button"
        >
          &times;
        </button>
      </div>
    </li>
  );
}
