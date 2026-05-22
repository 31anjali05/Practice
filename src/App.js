import React from "react";
import { useState, useEffect } from "react";
function App() {
  const [data, setData] = useState([]);

  async function fetchcomment() {
    const msg = await fetch("https://jsonplaceholder.typicode.com/comments");
    const response = await msg.json();
    console.log(response);
    setData(response);
  }
  useEffect(() => {
    fetchcomment();
  }, []);

  return (
    <>
      {data?.map((user, index) => {
        return (
          <>
            <div> {user.postId} </div>
            <div>{user.id}</div>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.body}</div>
            <br />
          </>
        );
      })}
    </>
  );
}
export default App;
