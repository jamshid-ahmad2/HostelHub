
const API_URL = 'http://localhost:3001/complaints';

const complaintForm = document.getElementById('complaintForm');
const complaintsList = document.getElementById('complaintsList');
const message = document.getElementById('message');

let editingId = null;

// Show message
function showMessage(text, type) {
    message.innerHTML = text;
    message.className = `mt-3 text-${type}`;
}

// Get all complaints
async function getComplaints() {
    try {
        const response = await fetch(API_URL);
        const complaints = await response.json();

        complaintsList.innerHTML = '';

        complaints.forEach(complaint => {
            complaintsList.innerHTML += `
                <tr>
                    <td>${complaint.complaint_id}</td>
                    <td>${complaint.student_id}</td>
                    <td>${complaint.subject}</td>
                    <td>${complaint.description}</td>
                    <td>${complaint.status}</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="editComplaint(${complaint.complaint_id}, ${complaint.student_id}, '${encodeURIComponent(complaint.subject)}', '${encodeURIComponent(complaint.description)}', '${complaint.status}')">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteComplaint(${complaint.complaint_id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage('Unable to load complaints.', 'danger');
    }
}

// Add or update complaint
complaintForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const student_id = Number(document.getElementById('student_id').value);
    const subject = document.getElementById('subject').value.trim();
    const description = document.getElementById('description').value.trim();
    const status = document.getElementById('status').value;

    if (student_id <= 0 || !subject || !description) {
        showMessage('Please enter valid complaint details.', 'danger');
        return;
    }

    const complaint = { student_id, subject, description, status };

    try {
        const url = editingId ? `${API_URL}/${editingId}` : API_URL;
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(complaint)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Something went wrong.', 'danger');
            return;
        }

        showMessage(
            editingId ? 'Complaint updated successfully!' : 'Complaint added successfully!',
            'success'
        );

        complaintForm.reset();
        editingId = null;
        complaintForm.querySelector('button[type="submit"]').textContent = 'Add Complaint';

        getComplaints();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
});

// Edit complaint
function editComplaint(id, student_id, subject, description, status) {
    editingId = id;

    document.getElementById('student_id').value = student_id;
    document.getElementById('subject').value = decodeURIComponent(subject);
    document.getElementById('description').value = decodeURIComponent(description);
    document.getElementById('status').value = status;

    complaintForm.querySelector('button[type="submit"]').textContent = 'Update Complaint';
}

// Delete complaint
async function deleteComplaint(id) {
    if (!confirm('Are you sure you want to delete this complaint?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Unable to delete complaint.', 'danger');
            return;
        }

        showMessage('Complaint deleted successfully!', 'success');
        getComplaints();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
}

// Load complaints when page opens
getComplaints();
