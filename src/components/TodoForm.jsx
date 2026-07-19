function TodoForm({
  task,
  setTask,
  handleAddTask,
  search,
  setSearch,
}) {
  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAddTask();
          }
        }}
      />

      <button onClick={handleAddTask}>
        Add
      </button>

      <input
        type="text"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default TodoForm;