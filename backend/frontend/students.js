
const API_URL = 'http://localhost:3001/students';

const studentForm = document.getElementById('studentForm');
const studentsList = document.getElementById('studentsList');
const message = document.getElementById('message');

let editingId = null;

// Show message
function showMessage(text, type) {
    message.innerHTML = text;
    message.className = `mt-3 text-${type}`;
}

// Get all students
async function getStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        studentsList.innerHTML = '';

        students.forEach(student => {
            studentsList.innerHTML += `
                <tr>
                    <td>${student.student_id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.phone || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="editStudent(${student.student_id}, '${encodeURIComponent(student.name)}', '${encodeURIComponent(student.email)}', '${encodeURIComponent(student.phone || '')}')">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteStudent(${student.student_id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage('Unable to load students.', 'danger');
    }
}

// Add or update student
studentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !email) {
        showMessage('Name and email are required.', 'danger');
        return;
    }

    const student = { name, email, phone };

    try {
        const url = editingId ? `${API_URL}/${editingId}` : API_URL;
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Something went wrong.', 'danger');
            return;
        }

        showMessage(
            editingId ? 'Student updated successfully!' : 'Student added successfully!',
            'success'
        );

        studentForm.reset();
        editingId = null;
        studentForm.querySelector('button[type="submit"]').textContent = 'Add Student';

        getStudents();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
});

// Edit student
function editStudent(id, name, email, phone) {
    editingId = id;

    document.getElementById('name').value = decodeURIComponent(name);
    document.getElementById('email').value = decodeURIComponent(email);
    document.getElementById('phone').value = decodeURIComponent(phone);

    studentForm.querySelector('button[type="submit"]').textContent = 'Update Student';
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Unable to delete student.', 'danger');
            return;
        }

        showMessage('Student deleted successfully!', 'success');
        getStudents();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
}

// Load students when page opens
getStudents();
