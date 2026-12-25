
const API_URL = 'http://localhost:3001/allocations';

const allocationForm = document.getElementById('allocationForm');
const allocationsList = document.getElementById('allocationsList');
const message = document.getElementById('message');

// Show message
function showMessage(text, type) {
    message.innerHTML = text;
    message.className = `mt-3 text-${type}`;
}

// Get all allocations
async function getAllocations() {
    try {
        const response = await fetch(API_URL);
        const allocations = await response.json();

        allocationsList.innerHTML = '';

        allocations.forEach(allocation => {
            allocationsList.innerHTML += `
                <tr>
                    <td>${allocation.allocation_id}</td>
                    <td>${allocation.student_id}</td>
                    <td>${allocation.room_id}</td>
                    <td>${allocation.allocation_date}</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="updateAllocation(${allocation.allocation_id}, ${allocation.student_id}, ${allocation.room_id})">
                            Update
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteAllocation(${allocation.allocation_id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage('Unable to load allocations.', 'danger');
    }
}

// Add allocation
allocationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const student_id = Number(document.getElementById('student_id').value);
    const room_id = Number(document.getElementById('room_id').value);

    if (student_id <= 0 || room_id <= 0) {
        showMessage('Please enter valid Student ID and Room ID.', 'danger');
        return;
    }

    const allocation = { student_id, room_id };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(allocation)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Something went wrong.', 'danger');
            return;
        }

        showMessage('Room allocated successfully!', 'success');

        allocationForm.reset();
        getAllocations();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
});

// Update allocation
async function updateAllocation(id, oldStudentId, oldRoomId) {

    const student_id = Number(prompt('Enter new Student ID:', oldStudentId));
    const room_id = Number(prompt('Enter new Room ID:', oldRoomId));

    if (!student_id || !room_id || student_id <= 0 || room_id <= 0) {
        alert('Please enter valid Student ID and Room ID.');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ student_id, room_id })
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Update failed.', 'danger');
            return;
        }

        showMessage('Allocation updated successfully!', 'success');
        getAllocations();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
}

// Delete allocation
async function deleteAllocation(id) {

    if (!confirm('Are you sure you want to delete this allocation?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Delete failed.', 'danger');
            return;
        }

        showMessage('Allocation deleted successfully!', 'success');
        getAllocations();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
}

// Load allocations when page opens
getAllocations();
