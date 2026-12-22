
# Student Management REST API

## Description
A REST API developed using Node.js,
Express.js and MongoDB Atlas.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- JavaScript

## Features
1. Add a student
2. Retrieve all students
3. Update student details
4. Delete a student

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create a .env file and add:

   MONGO_URI=your_mongodb_connection_string
   PORT=4000

4. Start the server:

   node server.js

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Add student |
| GET | /students | Get all students |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |
