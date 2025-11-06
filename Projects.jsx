import React, { useState } from "react";
import "./Projects.css";

function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const handleBack = () => setActiveProject(null);

  return (
    <section className="projects">
      <h2>My Projects</h2>

      {/* If no project selected, show cards */}
      {!activeProject && (
        <div className="cards">
          <div className="card" onClick={() => setActiveProject("todo")}>
            <h3>Todo App</h3>
            <p>Organize your daily tasks easily.</p>
          </div>
          <div className="card" onClick={() => setActiveProject("weather")}>
            <h3>Weather App</h3>
            <p>Displays live weather data using API.</p>
          </div>
          <div className="card" onClick={() => setActiveProject("counter")}>
            <h3>Counter App</h3>
            <p>Simple counter built with React hooks.</p>
          </div>
        </div>
      )}

      {/* If project selected, show app */}
      {activeProject && (
        <div className="project-view">
          <button className="back-btn" onClick={handleBack}>
            ← Back
          </button>

          {activeProject === "todo" && <TodoApp />}
          {activeProject === "weather" && <WeatherApp />}
          {activeProject === "counter" && <CounterApp />}
        </div>
      )}
    </section>
  );
}

/* --------------------- Mini Apps --------------------- */

// Todo App
function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  const removeTask = (i) => {
    setTasks(tasks.filter((_, idx) => idx !== i));
  };

  return (
    <div className="mini-app todo-app">
      <h3>Todo App</h3>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map((task, i) => (
          <li key={i}>
            {task} <span onClick={() => removeTask(i)}>❌</span>
            <span onClick={() => completeTask(i)}>✅</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Counter App
function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="mini-app counter-app">
      <h3>Counter App</h3>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

// Weather App
function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
      );
      const data = await res.json();
      setWeather(data);
    } catch {
      alert("City not found!");
    }
  };

  return (
    <div className="mini-app weather-app">
      <h3>Weather App</h3>
      <div className="weather-input">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>
      {weather && weather.main && (
        <div className="weather-info">
          <h4>{weather.name}</h4>
          <p>{weather.main.temp}°C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Projects;
