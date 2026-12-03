
import './App.css';
import StudentCard from './Student';

function App() {

    return (
        <div className="container">

            <h1>Student Attendance System</h1>

            <div className="student-list">

                <StudentCard
                    name="Rahul Sharma"
                    rollNo="101"
                    course="MCA"
                />

                <StudentCard
                    name="Shubham Kumar"
                    rollNo="102"
                    course="BCA"
                />

                <StudentCard
                    name="Ramesh Singh"
                    rollNo="103"
                    course="BBA"
                />

            </div>

        </div>
    );
}

export default App;
