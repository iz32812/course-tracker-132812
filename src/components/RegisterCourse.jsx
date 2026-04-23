import {useState} from "react";

function RegisterCourse({onAdd}){
   const[name,setName]=useState("");
   const[credits,setCredits]=useState(0);
   const[grade,setGrade]=useState(5);
   const[attending,setAttending]=useState(false);
   const[difficulty,setDifficulty]=useState("Easy");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() === "") {
            alert("Course name cannot be empty");
            return;
        }
        if (grade < 5 || grade > 10) {
            alert("Grade must be between 5 and 10");
            return;
        }
        const newCourse = {
            id: Date.now(),
            name,
            credits: Number(credits),
            grade: Number(grade),
            attending,
            difficulty
        };
        onAdd(newCourse);

        setName("");
        setCredits(0);
        setGrade(5);
        setAttending(false);
        setDifficulty("Easy");
    };
        return (
      <div>
          <form onSubmit={handleSubmit}>

              <input
                  type="text"
                  placeholder="Course name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
              />

              <input
                  type="number"
                  placeholder="Credit hours"
                  value={credits}
                  onChange={(e) => setCredits(e.target.value)}
              />

              <input
                  type="number"
                  placeholder="Current grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
              />

              <label>
                  Attending regularly
                  <input
                      type="checkbox"
                      checked={attending}
                      onChange={(e) => setAttending(e.target.checked)}
                  />
              </label>

              <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
              >
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Hard</option>
              </select>

              <button type="submit">Register</button>
          </form>

      </div>
    );
}

export default RegisterCourse;