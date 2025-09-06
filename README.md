# Project Setup

1. Please .env.example convert into .env
2. Set default admin users (ADMIN_EMAIL, ADMIN_PASS) in .env
3. npm install
4. npm run dev

# Job Management System API

This is a **Role-Based Job Management System** API built with Node.js, Express, MongoDB, and TypeScript.  
It supports three roles: **Admin**, **Recruiter**, and **Client** with role-based access control.

---

## **Roles & Responsibilities**

### Admin

- Login & manage profile
- Create Recruiters
- CRUD Recruiters
- CRUD Clients

### Recruiter

- Login & manage profile
- View job posts assigned to them
- Add notes to posts

### Client

- Login/Register
- Create job posts
- View all posts and recruiter notes

---

## **Base URL**

---

## **API List**

### 1️⃣ Auth APIs

| No  | Description         | Method | Endpoint                                                                           | Body / Params               |
| --- | ------------------- | ------ | ---------------------------------------------------------------------------------- | --------------------------- |
| 1   | Login               | POST   | [http://localhost:5000/api/auth/login](http://localhost:5000/api/auth/login)       | `{ email, password }`       |
| 2   | Client Registration | POST   | [http://localhost:5000/api/auth/register](http://localhost:5000/api/auth/register) | `{ name, email, password }` |

---

### 2️⃣ Admin APIs (Protected: Admin only)

#### Recruiter CRUD

| No  | Description          | Method | Endpoint                                                                                         | Body / Params               |
| --- | -------------------- | ------ | ------------------------------------------------------------------------------------------------ | --------------------------- |
| 3   | Create Recruiter     | POST   | [http://localhost:5000/api/admin/recruiters](http://localhost:5000/api/admin/recruiters)         | `{ name, email, password }` |
| 4   | List Recruiters      | GET    | [http://localhost:5000/api/admin/recruiters](http://localhost:5000/api/admin/recruiters)         | —                           |
| 5   | Get Recruiter        | GET    | [http://localhost:5000/api/admin/recruiters/:id](http://localhost:5000/api/admin/recruiters/:id) | `:id` = recruiter ID        |
| 6   | Update Recruiter     | PUT    | [http://localhost:5000/api/admin/recruiters/:id](http://localhost:5000/api/admin/recruiters/:id) | `{ name, password }`        |
| 7   | Delete Recruiter     | DELETE | [http://localhost:5000/api/admin/recruiters/:id](http://localhost:5000/api/admin/recruiters/:id) | `:id` = recruiter ID        |
| 8   | Manage Admin Profile | PUT    | [http://localhost:5000/api/admin/profile](http://localhost:5000/api/admin/profile)               | `{ name, password }`        |

#### Client CRUD

| No  | Description   | Method | Endpoint                                                                                   | Body / Params               |
| --- | ------------- | ------ | ------------------------------------------------------------------------------------------ | --------------------------- |
| 9   | Create Client | POST   | [http://localhost:5000/api/admin/clients](http://localhost:5000/api/admin/clients)         | `{ name, email, password }` |
| 10  | List Clients  | GET    | [http://localhost:5000/api/admin/clients](http://localhost:5000/api/admin/clients)         | —                           |
| 11  | Get Client    | GET    | [http://localhost:5000/api/admin/clients/:id](http://localhost:5000/api/admin/clients/:id) | `:id` = client ID           |
| 12  | Update Client | PUT    | [http://localhost:5000/api/admin/clients/:id](http://localhost:5000/api/admin/clients/:id) | `{ name, password }`        |
| 13  | Delete Client | DELETE | [http://localhost:5000/api/admin/clients/:id](http://localhost:5000/api/admin/clients/:id) | `:id` = client ID           |

---

### 3️⃣ Client APIs

| No  | Description         | Method | Endpoint                                                                       | Body / Params            |
| --- | ------------------- | ------ | ------------------------------------------------------------------------------ | ------------------------ | --- |
| 14  | Create Job (Client) | POST   | [http://localhost:5000/api/client/jobs](http://localhost:5000/api/client/jobs) | `{ title, description }` |
| 15  | Get Jobs            | GET    | [http://localhost:5000/api/client/jobs](http://localhost:5000/api/client/jobs) | —                        |     |

---

### 4️⃣ Recruiter APIs (Protected: Recruiter only)

| No  | Description | Method | Endpoint | Body / Params |
| --- | ----------- | ------ | -------- | ------------- |

| 16 | Get Assigned Lists | GET | [http://localhost:5000/api/recruiter/assigned](http://localhost:5000/api/recruiter/jobs/:jobId/notes) | |

| 17 | Add Note to Job | POST | [http://localhost:5000/api/recruiter/jobs/:jobId/notes](http://localhost:5000/api/recruiter/jobs/:jobId/notes) | `{ text: string }` |

| 18 | Manage Recruiter Profile | PUT | [http://localhost:5000/api/recruiter/profile](http://localhost:5000/api/recruiter/profile) | `{ name, password }` |

---

## **Response Format**

All responses follow the structure:

```json
{
  "status": true|false,
  "message": "Description of the result",
  "data": {...} // or null
}
```
