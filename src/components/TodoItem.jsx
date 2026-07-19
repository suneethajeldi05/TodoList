function TodoItem({
  item,
  handleToggleComplete,
  handleDeleteTask,
  handleEditTask,
  handleSaveTask,
  editingId,
  editText,
  setEditText,
}) {
  return (
    <div className="todo-item">
      {editingId === item.id ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <button className="save-btn" onClick={handleSaveTask}>
            💾
          </button>
        </>
      ) : (
        <>
          <div className="task-content">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => handleToggleComplete(item.id)}
            />

            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>
          </div>

          <div className="action-buttons">
            <button
              className="edit-btn"
              onClick={() => handleEditTask(item)}
            >
              ✏️
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDeleteTask(item.id)}
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;