import { useState } from "react"

function Todo() {
  const [text, setText] = useState("")
  const [list, setList] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  function addItem() {
    if (text === "") return;
    setList([...list, text]);
    setText("")
  }

  function editItem(index) {
    setText(list[index])
    setEditIndex(index)
  }

  function updateItem() {
    if (text === "") return;
    const newList = [...list];
    newList[editIndex] = text;
    setList(newList);
    setText("");
    setEditIndex(null);
  }

  function deleteItem(index) {
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  }

  return (
    <div className="todo-container">

      <div className="container-header">
        <div className="logo-badge">✦</div>
        <div>
          <h1>Todo App</h1>
          <div className="subtitle">Stay organized, stay ahead</div>
        </div>
        <div className="count-pill">{list.length} tasks</div>
      </div>

      <div className="divider" />

      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task"
        />
        {editIndex === null ? (
          <button className="btn-add" onClick={addItem}>
            Add
          </button>
        ) : (
          <button className="btn-add update-mode" onClick={updateItem}>
            Update
          </button>
        )}
      </div>

      <div className="todo-list">
        {list.length === 0 ? (
          <p className="empty-msg">No tasks yet </p>
        ) : (
          list.map((item, index) => (
            <div className="todo-item" key={index}>
              <div className="item-number">{index + 1}</div>

              <div className="item-text">{item}</div>

              <button className="btn-edit" onClick={() => editItem(index)}>
                Edit
              </button>

              <button className="btn-delete" onClick={() => deleteItem(index)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="footer">Built with <span>React</span> 🚀</div>
    </div>
  )
}

export default Todo
