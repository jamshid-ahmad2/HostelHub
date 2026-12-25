const cors = require('cors');
const express = require('express');
const pool = require('./db');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Welcome to HostelHub API');
});

// ================= STUDENTS =================

// Get all students
app.get('/students', async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM students');
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
});

// Add student
app.post('/students', async (req, res, next) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                error: 'Name and email are required'
            });
        }

        const result = await pool.query(
            'INSERT INTO students (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
            [name, email, phone]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Update student
app.put('/students/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                error: 'Name and email are required'
            });
        }

        const result = await pool.query(
            'UPDATE students SET name = $1, email = $2, phone = $3 WHERE student_id = $4 RETURNING *',
            [name, email, phone, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Delete student
app.delete('/students/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM students WHERE student_id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

// ================= ROOMS =================

// Get all rooms
app.get('/rooms', async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM rooms');
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
});

// Add room
app.post('/rooms', async (req, res, next) => {
    try {
        const { room_number, capacity, status } = req.body;

        if (!room_number || !capacity || capacity <= 0) {
            return res.status(400).json({
                error: 'Room number and valid capacity are required'
            });
        }

        const result = await pool.query(
            'INSERT INTO rooms (room_number, capacity, status) VALUES ($1, $2, $3) RETURNING *',
            [room_number, capacity, status || 'Available']
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Update room
app.put('/rooms/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { room_number, capacity, status } = req.body;

        if (!room_number || !capacity || capacity <= 0 || !status) {
            return res.status(400).json({
                error: 'Room number, valid capacity and status are required'
            });
        }

        const result = await pool.query(
            'UPDATE rooms SET room_number = $1, capacity = $2, status = $3 WHERE room_id = $4 RETURNING *',
            [room_number, capacity, status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Room not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Delete room
app.delete('/rooms/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM rooms WHERE room_id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Room not found' });
        }

        res.status(200).json({
            message: 'Room deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

// ================= COMPLAINTS =================

// Get all complaints
app.get('/complaints', async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM complaints');
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
});

// Add complaint
app.post('/complaints', async (req, res, next) => {
    try {
        const { student_id, subject, description, status } = req.body;

        if (!student_id || !subject || !description) {
            return res.status(400).json({
                error: 'Student ID, subject and description are required'
            });
        }

        const result = await pool.query(
            'INSERT INTO complaints (student_id, subject, description, status) VALUES ($1, $2, $3, $4) RETURNING *',
            [student_id, subject, description, status || 'Pending']
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Update complaint
app.put('/complaints/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { student_id, subject, description, status } = req.body;

        if (!student_id || !subject || !description || !status) {
            return res.status(400).json({
                error: 'Student ID, subject, description and status are required'
            });
        }

        const result = await pool.query(
            'UPDATE complaints SET student_id = $1, subject = $2, description = $3, status = $4 WHERE complaint_id = $5 RETURNING *',
            [student_id, subject, description, status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Complaint not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
});

// Delete complaint
app.delete('/complaints/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM complaints WHERE complaint_id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Complaint not found' });
        }

        res.status(200).json({
            message: 'Complaint deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

// ================= CENTRALIZED ERROR HANDLING =================

app.use((error, req, res, next) => {
    console.log(error.message);

    res.status(500).json({
        error: 'Internal Server Error'
    });
});

// ================= START SERVER =================

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
