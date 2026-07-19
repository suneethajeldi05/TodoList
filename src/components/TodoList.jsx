import TodoItem from "./TodoItem";

function TodoList({
  tasks,
  handleToggleComplete,
  handleDeleteTask,
  handleEditTask,
  handleSaveTask,
  editingId,
  editText,
  setEditText,

}) {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            handleToggleComplete={
              handleToggleComplete
            }
            handleDeleteTask={
              handleDeleteTask
            }
            handleEditTask={
                handleEditTask
            }
            handleSaveTask={
                handleSaveTask
            }

            editingId={
                editingId
            }
            editText={
                editText
            }
            setEditText={
                setEditText
            }
          />
        ))
      )}
    </div>
  );
}

export default TodoList;