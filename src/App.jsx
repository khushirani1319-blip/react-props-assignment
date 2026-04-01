import { useState } from "react";

// Child component
function TaskItem({ text, removeTask }) {
  return (
    <div style={{ marginTop: "10px" }}>
      <span>{text}</span>
      <button
        onClick={() => removeTask(text)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}

// Child component for list
function TaskList({ items, removeTask }) {
  return (
    <div>
      {items.map((item, index) => {
        return (
          <TaskItem
            key={index}
            text={item}
            removeTask={removeTask}
          />
        );
      })}
    </div>
  );
}

function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  function handleAddTask() {
    if (task === "") return;

    setTaskList([...taskList, task]);
    setTask("");
  }

  function handleDeleteTask(selectedTask) {
    const updatedList = taskList.filter(function (item) {
      return item !== selectedTask;
    });

    setTaskList(updatedList);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Todo App</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={handleAddTask}
        style={{ marginLeft: "10px" }}
      >
        Add Task
      </button>

      <TaskList
        items={taskList}
        removeTask={handleDeleteTask}
      />
    </div>
  );
}

export default App;