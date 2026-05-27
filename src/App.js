import React from "react";
import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  async function todohandler() {
    const task = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todolist = await task.json();
    console.log(todolist);
    setData(todolist);
  }
  useEffect(() => {
    todohandler();
  }, []);

  return (
    <>
      {data?.map((user, index) => {
        return (
          <div key={index}>
            <div>{user.userId}</div>
            <div>{user.id}</div>
            <div>{user.title}</div>
            <div>completed:{String(user.completed)}</div>
            <br />
          </div>
        );
      })}
    </>
  );
}
export default App;
