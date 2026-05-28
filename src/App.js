import React from "react";
import { useEffect, useState } from "react";
function App() {
  const [nested, setNested] = useState([]);
  async function userData() {
    const series = await fetch("https://jsonplaceholder.typicode.com/users");
    const nestedData = await series.json();
    console.log(nestedData);
    setNested(nestedData);
  }
  useEffect(() => {
    userData();
  }, []);

  return (
    <>
      {nested?.map((user, index) => {
        return (
          <div key={index}>
            <div>
              <b>ID</b>
              {user.id}
            </div>
            <div>
              <b>Name:</b>
              {user.name}
            </div>
            <div>
              <b>UserName:</b>
              {user.username}
            </div>
            <div>
              <b>Email:</b>
              {user.email}
            </div>
            <div>
              <b>address:</b>
              {user.address.suite}
            </div>
            &nbsp;
            <span>,{user.address.street}</span>&nbsp;
            <span>,{user.address.city}</span>&nbsp;
            <span>{user.address.zipcode}</span>
            <div>
              <span>
                <b>latitude:</b>
                {user.address.geo.lat}
              </span>
              &nbsp;
              <span>
                <b>longitude:</b>
                {user.address.geo.lng}
              </span>
            </div>
            <div>
              <b>PhoneNo.:</b>
              {user.phone}
            </div>
            <div>
              <b>Website:</b>
              {user.website}
            </div>
            <div>
              <span>
                <b>Company Details:</b>
                {user.company.name}
              </span>
              &nbsp;
              <span>,{user.company.catchPhrase}</span>&nbsp;
              <span>,{user.company.bs}</span>
            </div>
            <hr />
          </div>
        );
      })}
    </>
  );
}
export default App;
