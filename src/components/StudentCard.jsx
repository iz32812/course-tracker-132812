

function StudentCard({course}) {
    return(
        <div>
        <h3>{course.name}</h3>
        <p>Credits:{course.credits}</p>
        <p>Grade:{course.grade}</p>
        <p>Attending:{course.attending ? "Yes" : "No"}</p>
        <p>Difficulty:{course.difficulty}</p>

        {course.grade<6 && course.attending ===false &&(
            <p>At risk</p>
        )}

        {course.grade>=9 &&(
            <p>Eligible for distinction</p>
        )}
    </div>
    );
}

export default  StudentCard;