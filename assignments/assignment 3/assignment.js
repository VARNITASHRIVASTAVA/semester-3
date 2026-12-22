
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Student data
let students = [
    { id: 1, name: "Rahul", age: 20, course: "CSE" },
    { id: 2, name: "Priya", age: 21, course: "IT" }
];


// 1. CREATE - Add a new student
app.post('/students', (req, res) => {

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


// 2. READ - Retrieve all students
app.get('/students', (req, res) => {

    res.status(200).json(students);

});


// 3. UPDATE - Update student by ID
app.put('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name ?? student.name;
    student.age = req.body.age ?? student.age;
    student.course = req.body.course ?? student.course;

    res.json({
        message: "Student updated successfully",
        student: student
    });

});


// 4. DELETE - Delete student by ID
app.delete('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });

});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
