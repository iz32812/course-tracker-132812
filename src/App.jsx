
import './App.css'
import {useCallback, useState} from "react";
import StudentCard from "./components/StudentCard.jsx";
import RegisterCourse from "./components/RegisterCourse.jsx";

function App() {
  const [courses, setCourses]=useState([
    {
      id: 1,
      name:"Client Side Programming",
      credits: 6,
      grade:10,
      attending:true,
      difficulty:'Moderate'
    },
    {
      id: 2,
      name:"Operating Systems",
      credits: 6,
      grade:9,
      attending:true,
      difficulty:'Moderate'
    },
    {
      id: 3,
      name:"Database",
      credits: 6,
      grade:8,
      attending:true,
      difficulty:'Hard'
    },
    {
      id: 4,
      name:"Written Communication",
      credits: 3,
      grade:10,
      attending:true,
      difficulty:'Easy'
    },
    {
      id: 5,
      name:"Applied Probability and Statistics",
      credits: 6,
      grade:9,
      attending:true,
      difficulty:'Moderate'
    },
    {
      id: 6,
      name:"English for Information and Technology",
      credits: 3,
      grade:10,
      attending:true,
      difficulty:'Easy'
    }

  ]);
  // useCallback is used to keep the same version of the addCourse function between renders.
  // Without it, React would recreate the function every time the component updates,
 // which is not needed and can affect performance.
  const addCourse = useCallback((course) => {
    setCourses((prev) => [...prev, course]);
  }, []);

  return (
  <div>
    <h1>Isra Zhaku</h1>
    <h2>Student ID: 132812</h2>

    <h3>Add a new course</h3>
    <p>If you want to add a new course, fill out the registration form below:</p>

    <RegisterCourse onAdd={addCourse}/>
<br/>
    <h3>These are my enrolled courses for this semester: </h3>

    {courses.map((course)=>(
        <StudentCard key={course.id} course={course}/>
    ))}

  </div>
  );
}

export default App
