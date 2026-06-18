import React from "react";
import { useState } from "react";
function Form() {
  const [userId, setUserId] = useState();
  const [id, setId] = useState();
  const [title, setTitle] = useState();
  const [body, setBody] = useState();
  const [isShow, setIsShow] = useState(false);

  const handleData = async () => {
    setIsShow(true);
    let url = "https://jsonplaceholder.typicode.com/posts";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
        title: title,
        body: body,
        userId: userId,
      }),
    });
    const result = await response.json();
    console.log(result);
  };
  return (
    <>
      <input
        placeholder="UserId"
        type="text"
        onChange={(event) => {
          setUserId(event.target.value);
        }}
      />
      <br></br>
      <input
        placeholder="ID"
        type="text"
        onChange={(event) => {
          setId(event.target.value);
        }}
      />
      <br></br>
      <input
        placeholder="Contact"
        type="text"
        onChange={(event) => {
          setTitle(event.target.value);
        }}
      />
      <br></br>
      <input
        placeholder="Body"
        type="text"
        onChange={(event) => {
          setBody(event.target.value);
        }}
      />
      <br></br>
      <button
        onClick={() => {
          handleData();
        }}
      >
        Submit
      </button>
      {isShow ? (
        <>
          <label>userId:</label>
          <div>{userId}</div>
          <label>Id:</label>
          <div>{id}</div>
          <label>Title:</label>
          <div>{title}</div>
          <label>Body:</label>
          <div>{body}</div>
        </>
      ) : (
        <></>
      )}
    </>
  );
}
export default Form;
