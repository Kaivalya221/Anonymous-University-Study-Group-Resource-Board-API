# Anonymous University Study Group & Resource Board API

A robust, production-ready RESTful API built with Node.js, Express, and MongoDB. This backend application serves as an anonymous platform for university students to create study groups, share resources, and collaborate without requiring user authentication.

## 🚀 Tech Stack

*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB
*   **ODM:** Mongoose
*   **Environment Variables:** dotenv
*   **Cross-Origin:** cors

## ⚙️ Project Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Kaivalya221/Anonymous-University-Study-Group-Resource-Board-API.git
   cd Anonymous-University-Study-Group-Resource-Board-API
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (you can copy `.env.example`) and add your MongoDB URI:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/study-group-db
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:5000`.

---

## 📡 API Endpoints

This system requires no authentication. All endpoints are fully public.

### Study Groups (`/api/groups`)

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/groups` | List all study groups. | None |
| **POST** | `/api/groups` | Create a new study group. | `{ "name": "String", "subject": "String", "description": "String" }` |
| **GET** | `/api/groups/:id` | Get details of a specific group, populating all associated resources. | None |
| **DELETE** | `/api/groups/:id` | Delete a group. *Automatically cascades and deletes all associated resources.* | None |

### Resources (`/api/resources`)

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/resources` | Add a new resource link to an existing group. | `{ "title": "String", "url": "String", "authorName": "String", "groupId": "ObjectId" }` |
| **DELETE**| `/api/resources/:id` | Delete a specific resource. | None |

---

## 🏗️ Architecture & Features

*   **Strict MVC Structure:** Code is cleanly separated into `/models`, `/controllers`, and `/routes`.
*   **Robust Error Handling:** All async controller logic is wrapped in `try/catch` blocks returning standardized HTTP status codes (400, 404, 500).
*   **No Orphaned Data:** Database architecture enforces a strict cascading delete logic. Deleting a Study Group permanently removes all associated resources attached to that group's `_id`.
*   **Schema Validation:** Mongoose schemas strictly enforce required fields to prevent bad data insertion.
