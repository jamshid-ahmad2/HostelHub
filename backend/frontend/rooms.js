
const API_URL = 'http://localhost:3001/rooms';

const roomForm = document.getElementById('roomForm');
const roomsList = document.getElementById('roomsList');
const message = document.getElementById('message');

let editingId = null;

// Show message
function showMessage(text, type) {
    message.innerHTML = text;
    message.className = `mt-3 text-${type}`;
}

// Get all rooms
async function getRooms() {
    try {
        const response = await fetch(API_URL);
        const rooms = await response.json();

        roomsList.innerHTML = '';

        rooms.forEach(room => {
            roomsList.innerHTML += `
                <tr>
                    <td>${room.room_id}</td>
                    <td>${room.room_number}</td>
                    <td>${room.capacity}</td>
                    <td>${room.status}</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="editRoom(${room.room_id}, '${encodeURIComponent(room.room_number)}', ${room.capacity}, '${room.status}')">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteRoom(${room.room_id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage('Unable to load rooms.', 'danger');
    }
}

// Add or update room
roomForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const room_number = document.getElementById('room_number').value.trim();
    const capacity = Number(document.getElementById('capacity').value);
    const status = document.getElementById('status').value;

    if (!room_number || capacity <= 0) {
        showMessage('Room number and valid capacity are required.', 'danger');
        return;
    }

    const room = { room_number, capacity, status };

    try {
        const url = editingId ? `${API_URL}/${editingId}` : API_URL;
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(room)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Something went wrong.', 'danger');
            return;
        }

        showMessage(
            editingId ? 'Room updated successfully!' : 'Room added successfully!',
            'success'
        );

        roomForm.reset();
        editingId = null;
        roomForm.querySelector('button[type="submit"]').textContent = 'Add Room';

        getRooms();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
});

// Edit room
function editRoom(id, room_number, capacity, status) {
    editingId = id;

    document.getElementById('room_number').value = decodeURIComponent(room_number);
    document.getElementById('capacity').value = capacity;
    document.getElementById('status').value = status;

    roomForm.querySelector('button[type="submit"]').textContent = 'Update Room';
}

// Delete room
async function deleteRoom(id) {
    if (!confirm('Are you sure you want to delete this room?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Unable to delete room.', 'danger');
            return;
        }

        showMessage('Room deleted successfully!', 'success');
        getRooms();

    } catch (error) {
        showMessage('Server connection failed.', 'danger');
    }
}

// Load rooms when page opens
getRooms();
