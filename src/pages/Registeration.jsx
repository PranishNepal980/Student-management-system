import { useState } from "react";

function Registration({ onAddStudent }) {

    const [student, setStudent] = useState({
        studentId: "",
        name: "",
        email: "",
        phone: "",
        course: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setIsSubmitting(true);
        try {            await onAddStudent(student);
            setStudent({
                studentId: "",
                name: "",
                email: "",
                phone: "",
                course: ""
            });
            setSuccess("Student Registered Successfully!");
        } catch (submitError) {
            setError(submitError.message || "Unable to register student");
        } finally {
           setIsSubmitting(false); }
    };
    return (
        <>
            <h1>Student Registration Form</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="studentId"
                    placeholder="Student ID"
                    value={student.studentId}
                    onChange={handleChange}
                    required />
                <input type="text" name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                    required />
                <input type="email" name="email"
                    placeholder="Email Address"
                    value={student.email}
                    onChange={handleChange}
                    required/>
                <input type="text" name="phone"
                    placeholder="Phone Number"
                    value={student.phone}
                    onChange={handleChange}
                    required />
                <input type="text" name="course"
                    placeholder="Course"
                    value={student.course}
                    onChange={handleChange}
                    required />
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registering..." : "Register Student"}
                </button>
            </form>
            {error && <p role="alert">{error}</p>}
            {success && <p role="status">{success}</p>}</>  );}
export default Registration;