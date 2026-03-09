import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, editStudent, updateStudent }) {

const [student, setStudent] = useState({
name: "",
email: "",
age: ""
});

useEffect(() => {
if (editStudent) {
setStudent(editStudent);
}
}, [editStudent]);

const handleChange = (e) => {
setStudent({
...student,
[e.target.name]: e.target.value
});
};

const handleSubmit = (e) => {

e.preventDefault();

if (!student.name || !student.email || !student.age) {
alert("All fields required");
return;
}

const emailPattern = /\S+@\S+\.\S+/;

if (!emailPattern.test(student.email)) {
alert("Invalid email");
return;
}

if (editStudent) {
updateStudent(student);
} else {
addStudent(student);
}

setStudent({ name: "", email: "", age: "" });
};

return (

<form onSubmit={handleSubmit}>

<h3>{editStudent ? "Edit Student" : "Add Student"}</h3>

<input
name="name"
placeholder="Name"
value={student.name}
onChange={handleChange}
/>

<br/><br/>

<input
name="email"
placeholder="Email"
value={student.email}
onChange={handleChange}
/>

<br/><br/>

<input
name="age"
placeholder="Age"
value={student.age}
onChange={handleChange}
/>

<br/><br/>

<button type="submit">
{editStudent ? "Update Student" : "Add Student"}
</button>

</form>

);
}

export default StudentForm;
