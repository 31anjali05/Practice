import React from "react";
import { useState, useEffect } from "react";
function App() {
  const [photo, setPhoto] = useState([]);
  async function picture() {
    const pics = await fetch("https://jsonplaceholder.typicode.com/photos");
    const images = await pics.json();
    console.log(images);
    setPhoto(images);
  }
  useEffect(() => {
    picture();
  }, []);
  return (
    <>
      {photo?.map((user, index) => {
        return (
          <>
            {/* <img src="https://picsum.photos/200/300" alt="API image" /> */}
            <div>
              <label> Album ID : </label>
              {user.albumId}
            </div>
            <div>
              <label> ID : </label>
              {user.id}
            </div>
            <div>
              <label> Title : </label>
              {user.title}
            </div>
            <div>
              <label> URL : </label>
              <img src="https://picsum.photos/200/300" alt="API image" />
            </div>
            <div>
              <label> Thumbnail : </label>
              {user.thumbnail}
            </div>
          </>
        );
      })}
    </>
  );
}
export default App;
