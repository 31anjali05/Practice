import React from "react";
import { useState, useEffect } from "react";
function App() {
  const [input, setInput] = useState([]);
  async function albumsApi() {
    const title = await fetch("https://jsonplaceholder.typicode.com/albums");
    const result = await title.json();
    console.log(result);
    setInput(result);
  }
  useEffect(() => {
    albumsApi();
  }, []);

  return (
    <>
      {input?.map((user, index) => {
        return (
          <>
            <div>{user.userId}</div>
            <div>{user.id}</div>
            <div>{user.title}</div>
          </>
        );
      })}
    </>
  );
}

export default App;

// import React from "react";
// import { useState, useEffect } from "react";
// function App() {
//   const [data, setData] = useState([]);

//   async function fetchalbums() {
//     const title = await fetch("https://jsonplaceholder.typicode.com/albums");
//     const result = await title.json();
//     console.log(result);
//     setData(result);
//   }
//   useEffect(() => {
//     fetchalbums();
//   }, []);

//   return (
//     <>
//       {data?.map((user, index) => {
//         return (
//           <>
//             <div>{user.userId}</div>
//             <div>{user.id}</div>
//             <div>{user.title}</div>
//             <br />
//           </>
//         );
//       })}
//     </>
//   );
// }
// export default App;
