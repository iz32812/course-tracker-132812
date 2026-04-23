import { useState, useRef } from "react";

function RegisterCourse({ onAdd }) {
    const nameRef = useRef(null);

    const [name, setName] = useState("");
    const [credits, setCredits] = useState(0);
    const [grade, setGrade] = useState(5);
    const [attending, setAttending] = useState(false);
    const [difficulty, setDifficulty] = useState("Easy");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim() === "") {
            // useRef is used here to focus the input field directly when the name is empty.
            // this makes it easier for the user to see where the problem is,
            // instead of only showing an alert message.
            nameRef.current.focus();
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
                    ref={nameRef}
                    type="text"
                    placeholder="Course name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <label>
                    Credit:
                <input
                    type="number"
                    placeholder="Credit"
                    value={credits}
                    onChange={(e) => setCredits(e.target.value)}
                />
                </label>

                <label>
                    Grade:

                <input
                    type="number"
                    placeholder="Current grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                />
                </label>

                <label>
                    Attending:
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