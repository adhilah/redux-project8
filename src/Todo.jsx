import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./todoSlice";
import { selectTasks } from "./selectors";

function Todo() {
  const [text, setText] = useState("");
  const tasks = useSelector(selectTasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text !== "") {
      dispatch(addTask(text));
      setText("");
    }
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleAdd}>Add Task</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
