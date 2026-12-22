
// Get HTML elements

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const studentRoll = document.getElementById("studentRoll");
const studentEmail = document.getElementById("studentEmail");
const studentBranch = document.getElementById("studentBranch");

const searchInput = document.getElementById("searchInput");
const branchFilter = document.getElementById("branchFilter");

const studentTableBody = document.getElementById("studentTableBody");
const noRecord = document.getElementById("noRecord");

const totalStudents = document.getElementById("totalStudents");
const totalBranches = document.getElementById("totalBranches");


// Get students from Local Storage

let students = JSON.parse(localStorage.getItem("students")) || [];


// Display students when page loads

displayStudents();


// Enroll Student

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const roll = studentRoll.value.trim();
    const email = studentEmail.value.trim();
    const branch = studentBranch.value;

    // Check duplicate roll number

    const duplicate = students.some(function(student) {

        return student.roll.toLowerCase() === roll.toLowerCase();

    });

    if (duplicate) {

        alert("A student with this roll number already exists!");
        return;

    }

    // Create new student object

    const newStudent = {

        id: Date.now(),
        name: name,
        roll: roll,
        email: email,
        branch: branch

    };

    // Add student to array

    students.push(newStudent);

    // Save students

    saveStudents();

    // Display updated records

    displayStudents();

    // Reset form

    studentForm.reset();

    alert("Student enrolled successfully!");

});


// Display Students

function displayStudents() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedBranch = branchFilter.value;

    // Filter students

    const filteredStudents = students.filter(function(student) {

        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.branch.toLowerCase().includes(searchValue);

        const matchesBranch =
            selectedBranch === "All" ||
            student.branch === selectedBranch;

        return matchesSearch && matchesBranch;

    });

    // Clear table

    studentTableBody.innerHTML = "";

    // Show no record message

    if (filteredStudents.length === 0) {

        noRecord.style.display = "block";

    } else {

        noRecord.style.display = "none";

        // Add students to table

        filteredStudents.forEach(function(student, index) {

            const row = document.createElement("tr");

            // Create table cells safely

            const values = [
                index + 1,
                student.name,
                student.roll,
                student.email,
                student.branch
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            // Delete button

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function() {

                deleteStudent(student.id);

            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentTableBody.appendChild(row);

        });

    }

    // Update dashboard

    updateDashboard();

}


// Delete Student

function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    students = students.filter(function(student) {

        return student.id !== id;

    });

    saveStudents();

    displayStudents();

}


// Search Student

searchInput.addEventListener("input", function() {

    displayStudents();

});


// Filter Student by Branch

branchFilter.addEventListener("change", function() {

    displayStudents();

});


// Save Students to Local Storage

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// Update Dashboard

function updateDashboard() {

    // Total Students

    totalStudents.textContent = students.length;

    // Find unique branches

    const branches = new Set(
        students.map(function(student) {

            return student.branch;

        })
    );

    totalBranches.textContent = branches.size;

}
