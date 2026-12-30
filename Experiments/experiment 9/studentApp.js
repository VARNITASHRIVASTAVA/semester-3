
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Atlas Connected'))
    .catch(err => console.log('MongoDB Error:', err.message));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Student Model
const Student = mongoose.model('Student', studentSchema, 'students');

// GET - Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET - Retrieve student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student)
            return res.status(404).json({ message: 'Student not found' });

        res.json(student);
    } catch (err) {
        res.status(400).json({ message: 'Invalid ID' });
    }
});

// POST - Add a new student
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT - Update student details
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student)
            return res.status(404).json({ message: 'Student not found' });

        res.json(student);
    } catch (err) {
        res.status(400).json({ message: 'Invalid ID or data' });
    }
});

// DELETE - Delete a student
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student)
            return res.status(404).json({ message: 'Student not found' });

        res.json({ message: 'Student deleted successfully', student });
    } catch (err) {
        res.status(400).json({ message: 'Invalid ID' });
    }
});

// Start server after database connection
mongoose.connection.once('open', () => {
    app.listen(process.env.PORT || 5000, () => {
        console.log('Server running on port 5000');
    });
});
