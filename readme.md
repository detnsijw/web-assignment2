# Assignment 2: Web Application Architecture with Express — Personal Portfolio Management System

**Student Name:** Abilda  
**Group:** SE-2511  
**Course:** Web Application Development  

---

## 1. Objective

The objective of this assignment is to design and implement a RESTful backend web application using **Node.js** and **Express.js** for managing personal portfolio information. The project demonstrates practical mastery of the **Model-View-Controller (MVC)** architectural pattern, modular routing with `express.Router()`, custom validation and logging middleware, and centralized HTTP error handling (`400`, `404`, `500`).

---

## 2. Project Structure (MVC Architecture)

To maintain a clean separation of concerns, routing, request handling, validation, and data storage are separated into dedicated modules rather than placed inside `app.js`:

```text
Assignment 2 WEB/
├── data/
│   └── profiles.json             # Persistent JSON file storage for portfolio records
├── models/
│   └── profileModel.js           # Data access layer (reading/writing profiles.json)
├── controllers/
│   └── profileController.js      # Request handling, status codes, and JSON responses
├── middlewares/
│   ├── validateProfile.js        # Input validation middleware (400 Bad Request)
│   └── errorHandler.js           # 404 Not Found and centralized 500 error handlers
├── routes/
│   └── profileRoutes.js          # Modular Express router mounted at /api/profiles
├── screenshots/                  # Postman verification screenshots
├── app.js                        # Main entry point, middleware setup, server startup
├── package.json                  # Project metadata and dependencies
└── README.md                     # Project documentation and testing report
```

---

## 3. Setup and Installation Steps

1. **Clone the repository and navigate to the project directory:**
   ```bash
   git clone <your-github-repository-url>
   cd "Assignment 2 WEB"
   ```
2. **Install dependencies (`express`):**
   ```bash
   npm install
   ```
3. **Start the Express server on port `3000`:**
   ```bash
   node app.js
   ```
   The server will start and listen at `http://localhost:3000`.

---

## 4. API Endpoints Documentation

| Method | Endpoint | Description | Success Status | Error Statuses |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all portfolio profiles | `200 OK` | `500` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK` | `404`, `500` |
| `POST` | `/api/profiles` | Create a new portfolio profile | `201 Created` | `400`, `500` |
| `PUT` | `/api/profiles/:id` | Update an existing profile by ID | `200 OK` | `400`, `404`, `500` |
| `DELETE` | `/api/profiles/:id` | Delete a profile by ID | `200 OK` | `404`, `500` |

### Profile JSON Schema Example
```json
{
  "id": "1",
  "name": "Arman Abilda",
  "email": "251024@astanait.edu.kz",
  "title": "Backend Node.js Developer",
  "biography": "Software Engineering student at AITU building scalable REST APIs.",
  "skills": ["Node.js", "Express.js", "MongoDB", "JavaScript"]
}
```

---

## 5. Step-by-Step Implementation & Postman Testing

### Step 1: Project Initialization and Server Startup
Initialized the Node.js project (`npm init -y`), installed Express (`npm install express`), and configured `app.js` with `express.json()`, a custom request logger middleware, modular routes, and centralized error handlers on port `3000`.

![Server Startup](./screenshots/step1_server_startup.png)

---

### Step 2: Retrieve All Profiles (`GET /api/profiles`)
Sent a `GET` request to `http://localhost:3000/api/profiles`. The server returned `200 OK` along with the total record count and array of stored profiles.

![GET All Profiles](./screenshots/step2_get_all_profiles.png)

---

### Step 3: Create a New Profile (`POST /api/profiles` — Valid Request)
Sent a `POST` request with a valid JSON payload (`name`, `email`, `title`, `biography`, `skills`). The validation middleware passed the request to the controller, returning `201 Created` and the newly generated profile object.

![POST Create Profile](./screenshots/step3_create_profile.png)

---

### Step 4: Retrieve a Specific Profile (`GET /api/profiles/:id`)
Sent a `GET` request with an existing profile ID (`http://localhost:3000/api/profiles/1`). The server returned `200 OK` and the matching profile JSON object.

![GET Profile By ID](./screenshots/step4_get_profile_by_id.png)

---

### Step 5: Update an Existing Profile (`PUT /api/profiles/:id`)
Sent a `PUT` request to `http://localhost:3000/api/profiles/1` with updated profile information. After passing validation, the server updated `profiles.json` and returned `200 OK`.

![PUT Update Profile](./screenshots/step5_update_profile.png)

---

### Step 6: Input Validation Error (`POST /api/profiles` — 400 Bad Request)
Sent a `POST` request missing required fields (`email` and `biography`). The `validateProfile` middleware intercepted the request and returned `400 Bad Request` with a descriptive JSON error message.

![POST Validation Error 400](./screenshots/step6_validation_error_400.png)

---

### Step 7: Nonexistent Resource & Unknown Route (`404 Not Found`)
Tested `GET /api/profiles/99999` (nonexistent ID) and `GET /api/unknown` (unregistered endpoint). Both returned structured `404 Not Found` JSON error responses.

![GET Not Found 404](./screenshots/step7_not_found_404_id.png)
![GET Not Found 404](./screenshots/step7_not_found_404_route.png)

---

### Step 8: Delete a Profile (`DELETE /api/profiles/:id`)
Sent a `DELETE` request to `http://localhost:3000/api/profiles/1`. The server removed the profile from storage and returned `200 OK` with a confirmation message.

![DELETE Profile](./screenshots/step8_delete_profile.png)

---

## 6. Summary of Work Process

During this assignment, I built a modular REST API with Express.js following the MVC design pattern. Organizing the project into `routes/`, `controllers/`, `models/`, and `middlewares/` made each layer easy to test and maintain independently. Implementing custom validation and centralized error handling ensured that all client mistakes (`400 Bad Request`), missing resources (`404 Not Found`), and unexpected server errors (`500 Internal Server Error`) return consistent JSON responses. Finally, testing every endpoint in Postman verified full CRUD functionality and proper HTTP status code behavior.