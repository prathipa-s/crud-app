let students = JSON.parse(localStorage.getItem("students")) || [];
let editId = null;

// Display students in the table
function displayStudents() {
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td>
        <button class="action-btn" onclick="editStudent(${student.id})">Edit</button>
        <button class="action-btn delete" onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Add student
document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("studentName").value.trim();
  const course = document.getElementById("studentCourse").value.trim();

  if (name === "" || course === "") {
    alert("Please fill out all fields!");
    return;
  }

  const newStudent = {
    id: Date.now(),
    name,
    course
  };

  students.push(newStudent);
  localStorage.setItem("students", JSON.stringify(students));

  displayStudents();
  clearForm();
});

// Edit student
function editStudent(id) {
  const student = students.find((s) => s.id === id);
  document.getElementById("studentName").value = student.name;
  document.getElementById("studentCourse").value = student.course;

  editId = id;
  document.getElementById("addBtn").style.display = "none";
  document.getElementById("updateBtn").style.display = "inline";
}

// Update student
document.getElementById("updateBtn").addEventListener("click", () => {
  const name = document.getElementById("studentName").value.trim();
  const course = document.getElementById("studentCourse").value.trim();

  if (name === "" || course === "") {
    alert("Please fill out all fields!");
    return;
  }

  students = students.map((student) =>
    student.id === editId ? { ...student, name, course } : student
  );

  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  clearForm();

  document.getElementById("addBtn").style.display = "inline";
  document.getElementById("updateBtn").style.display = "none";
  editId = null;
});

// Delete student
function deleteStudent(id) {
  if (confirm("Are you sure you want to delete this student?")) {
    students = students.filter((student) => student.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
  }
}

// Clear form fields
function clearForm() {
  document.getElementById("studentName").value = "";
  document.getElementById("studentCourse").value = "";
}

// Initialize
displayStudents();
