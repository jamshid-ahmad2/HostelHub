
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

// Load allocations when page opens
getAllocations();
