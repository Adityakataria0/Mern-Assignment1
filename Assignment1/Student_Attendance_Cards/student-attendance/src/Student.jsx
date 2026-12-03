
import { useState } from 'react';

function StudentCard(props) {

    const [status, setStatus] = useState("Absent");
    const [marks, setMarks] = useState(0);

    function toggleStatus() {
        if (status === "Absent") {
            setStatus("Present");
        } else {
            setStatus("Absent");
        }
    }

    function increaseMarks() {
        setMarks(marks + 1);
    }

    function decreaseMarks() {
        if (marks > 0) {
            setMarks(marks - 1);
        }
    }

    return (
        <div className="card">

            <h2>{props.name}</h2>

            <p>Roll No: {props.rollNo}</p>

            <p>Course: {props.course}</p>

            <p>
                Attendance: 
                <span style={{ color: status === "Present" ? "green" : "red" }}>
                    {" " + status}
                </span>
            </p>

            <button onClick={toggleStatus}>
                Toggle Attendance
            </button>

            <h3>Marks: {marks}</h3>

            <button onClick={increaseMarks}>+1</button>

            <button onClick={decreaseMarks}>-1</button>

        </div>
    );
}

export default StudentCard;
