import React from "react";
import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);

  async function fetchphotos() {
    const response = await fetch("https://jsonplaceholder.typicode.com/photos");
    const result = await response.json();
    console.log(result);
    setData(result);
  }
  useEffect(() => {
    fetchphotos();
  }, []);
  return (
    <>
      <h3>Hello Everyone..!</h3>
      {data?.map((user, index) => {
        return (
          <>
            <div>
              <label>AlbumId: </label>
              {user.albumId}
            </div>
            <div>
              <label>Id:</label>
              {user.id}
            </div>
            <div>
              <label>ThumbnailUrl:</label>
              {user.thumbnailUrl}
              <img src={user.thumbnailUrl} alt="thumbnailimg" />
            </div>
            <div>
              <label>Title:</label>
              {user.title}
            </div>
            <div>
              <label>Url:</label>
              {user.url}
            </div>
            <br />
          </>
        );
      })}
    </>
  );
}

export default App;
