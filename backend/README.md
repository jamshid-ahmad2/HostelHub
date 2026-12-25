# 🏨 HostelHub
### Smart Hostel Management System

**A Web-Based Solution for Efficient Hostel Management**

HostelHub is a full-stack web application developed to simplify hostel management. It provides a centralized platform to manage student records, hostel rooms, room allocations, and student complaints through a user-friendly interface.

## ✨ Key Modules

- **Student Management:** Add, view, update, and delete student records.
- **Room Management:** Manage hostel room details, capacity, and availability.
- **Room Allocations:** Maintain student room allocation information.
- **Complaint Management:** Record, track, update, and manage student complaints.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| PostgreSQL | Relational database |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
HostelHub/
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── test-db.js
│   │
│   └── frontend/
│       ├── index.html
│       ├── students.html
│       ├── rooms.html
│       ├── allocations.html
│       ├── complaints.html
│       ├── style.css
│       ├── students.js
│       ├── rooms.js
│       ├── allocations.js
│       └── complaints.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run HostelHub locally.

### 1. Clone the Repository

```bash
git clone https://github.com/jamshid-ahmad2/HostelHub.git
```

### 2. Navigate to the Project

```bash
cd HostelHub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=hostelhub
DB_PASSWORD=your_password
DB_PORT=5432
```

Replace `your_password` with your PostgreSQL password.

### 5. Database Setup

- Create a PostgreSQL database named `hostelhub`.
- Create the required tables: students, rooms, allocations, and complaints.

### 6. Start the Backend Server

```bash
node backend/server.js
```

The server will run at:

`http://localhost:3001`

### 7. Run the Frontend

Open `backend/frontend/index.html` using the VS Code Live Server extension.

## 🔗 REST API Endpoints

Base URL: `http://localhost:3001`

| Module | Method | Endpoint | Operation |
|---|---|---|---|
| Students | GET | `/students` | Get all students |
| Students | GET | `/students/:id` | Get student by ID |
| Students | POST | `/students` | Add student |
| Students | PUT | `/students/:id` | Update student |
| Students | DELETE | `/students/:id` | Delete student |
| Rooms | GET | `/rooms` | Get all rooms |
| Rooms | GET | `/rooms/:id` | Get room by ID |
| Rooms | POST | `/rooms` | Add room |
| Rooms | PUT | `/rooms/:id` | Update room |
| Rooms | DELETE | `/rooms/:id` | Delete room |
| Complaints | GET | `/complaints` | Get all complaints |
| Complaints | GET | `/complaints/:id` | Get complaint by ID |
| Complaints | POST | `/complaints` | Add complaint |
| Complaints | PUT | `/complaints/:id` | Update complaint |
| Complaints | DELETE | `/complaints/:id` | Delete complaint |

## 🎯 Project Objectives

- Digitize basic hostel management activities.
- Maintain organized student and room records.
- Simplify room allocation management.
- Provide a structured complaint management process.
- Practice full-stack web development and REST API integration.

## 👨‍💻 Developer

**BS Computer Science Student**

Developed as a university semester project.

---

*HostelHub — Making Hostel Management Simpler and More Organized.*