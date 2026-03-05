import React, { useState } from "react";

const Todo = () => {
  const [todolist, setTodolist] = useState([
    { id: 1, name: "task1", done: false },
    { id: 2, name: "task1", done: false },
  ]);

  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
    console.log(e.target.value);
  };

  return (
    <div>
      <h1>Todos</h1>
      <div>
        <form className="form-inline">
          <div className="form-group mx-sm-3 mb-2">
            <input
              type="text"
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <button className="btn btn-primary mb-2">Add</button>
        </form>
      </div>
      <ul className="list-group">
        {todolist.map((task) => (
          <li key={task.id} className="list-group-item">
            {task.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
