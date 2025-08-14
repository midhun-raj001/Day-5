import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'
import StudentCard from './StudentCard from'

export function App() {
  const [count, setCount] = useState(0)
const [students, setStudents] = useState([
  { name: "John Doe", course: "React Basics" },
  { name: "Jane Smith", course: "Advanced JS" }
]);

const [name, setName] = useState("");
const [course, setCourse] = useState("");
function showWelcome() {
  alert("Welcome to React!");
}
function addStudent() {
  if (name.trim() === "" || course.trim() === "") return;
  setStudents([...students, { name, course }]);
  setName("");
  setCourse("");
}
function deleteStudent(index) {
  const updated = students.filter((_, i) => i !== index);
  setStudents(updated);
}
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} class="logo" alt="Vite logo" />
        </a>
        <a href="https://preactjs.com" target="_blank">
          <img src={preactLogo} class="logo preact" alt="Preact logo" />
        </a>
      </div>
      <input
  type="text"
  placeholder="Enter name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
<input
  type="text"
  placeholder="Enter course"
  value={course}
  onChange={(e) => setCourse(e.target.value)}
/>
<button onClick={addStudent}>Add Student</button>
      {students.map((student, index) => (
  <div key={index}>
    <StudentCard name={student.name} course={student.course} />
    <button onClick={() => deleteStudent(index)}>Delete</button>
  </div>
))}
<button onClick={showWelcome}>
  Click Me
</button>
      <div class="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/app.jsx</code> and save to test HMR
        </p>
      </div>
      <p>
        Check out{' '}
        <a
          href="https://preactjs.com/guide/v10/getting-started#create-a-vite-powered-preact-app"
          target="_blank"
        >
          create-preact
        </a>
        , the official Preact + Vite starter
      </p>
      <p class="read-the-docs">
        Click on the Vite and Preact logos to learn more
      </p>
    </>
  )
}
