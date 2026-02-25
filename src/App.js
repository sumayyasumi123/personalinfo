import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];
  const [message, setMessage] = useState("Click the button to see my enthusiasm!");
  const [headingColor, setHeadingColor] = useState("white");
  const showEnthusiasm = () => {
    setMessage("Hello from React! I love my hobbies!");
    setHeadingColor("lightblue");
    document.getElementById("enthusiasmMessage").innerText =
      "Hello from React! I love my hobbies!";
  };

  const hobbiesListForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesListForLoop.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  return (
    <div className="container mt-4">
      <h1 style={{ backgroundColor: headingColor }} className="p-3">
        My Personal Info & Hobbies
      </h1>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Personal Information</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>
      <h3>My Favorite Hobbies (For Loop)</h3>
      <ul>{hobbiesListForLoop}</ul>

      <h3>My Favorite Hobbies (map)</h3>
      <ul>
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <button className="btn btn-primary mt-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>
      <p id="enthusiasmMessage" className="mt-3">
        {message}
      </p>
    </div>
  );
}

export default App;
