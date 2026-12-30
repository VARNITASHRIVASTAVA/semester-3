
require('dotenv').config();

const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

// Create student schema
const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: Number,
    age: Number,
    course: String
});

// Create student model
const Student = mongoose.model(
    'Student', studentSchema, 'students'
);

// Connect to MongoDB Atlas
async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: 'mt2db'
        });

        console.log("MongoDB Atlas connected successfully");
        console.log("Database:", mongoose.connection.name);

        // Insert student data
        const student = await Student.create({
            name: "Varnita",
            rollNo: 101,
            age: 20,
            course: "B.Tech"
        });

        console.log("Student inserted successfully");
        console.log(student);

        // Display all students
        const students = await Student.find();
        console.log("All students:", students);

    } catch (err) {
        console.log("MongoDB error:", err.message);
    } finally {
        await mongoose.disconnect();
    }
}

main();
