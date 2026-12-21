# Jobby App

A responsive job search application built with **React.js**. Users can log in, explore job opportunities, search and filter jobs based on employment type and salary range, and view detailed information about individual jobs.

## Features

- **User Authentication**
  - Login using username and password.
  - JWT-based authentication.
  - Protected routes for authenticated users.
  - Logout functionality.

- **Job Search**
  - Browse available job opportunities.
  - Search jobs by keyword.
  - Filter jobs by employment type.
  - Filter jobs by minimum salary package.
  - Apply multiple filters simultaneously.

- **Job Details**
  - View detailed job descriptions.
  - Explore required skills and company information.
  - View similar job recommendations.
  - Visit the company's official website.

- **User Experience**
  - Responsive user interface.
  - Loading indicators while fetching data.
  - Error and retry handling.
  - No jobs and page not found views.

## Technologies Used

- React.js
- JavaScript (ES6+)
- React Router
- HTML5
- CSS3
- REST APIs
- Fetch API
- JWT Authentication
- js-cookie
- React Icons

## Application Routes

| Route | Description |
|---|---|
| `/login` | User login page |
| `/` | Home page |
| `/jobs` | Job listings and filters |
| `/jobs/:id` | Individual job details |
| `/not-found` | Page not found |

## API Integration

The application uses REST APIs to handle authentication and retrieve job-related information.

| API | Method | Purpose |
|---|---|---|
| `/login` | POST | User authentication |
| `/profile` | GET | Retrieve user profile |
| `/jobs` | GET | Fetch and filter job listings |
| `/jobs/:id` | GET | Retrieve job details and similar jobs |

**API Base URL:** `https://apis.ccbp.in`

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm installed.
- Git installed.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/jobby-app.git
   ```

2. Navigate to the project directory:

   ```bash
   cd jobby-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open the application in your browser at `http://localhost:3000`.

## Demo Credentials

The following credentials are provided by the CCBP assignment API:

```text
Username: rahul
Password: rahul@2021
```

## Learning Outcomes

Through this project, I practised:

- Implementing authentication and protected routes in React.
- Managing component state and lifecycle methods.
- Working with REST APIs using Fetch.
- Handling asynchronous operations and API responses.
- Implementing search functionality and multiple filters.
- Passing data between components using props.
- Managing navigation using React Router.
- Building responsive interfaces with CSS.

## Acknowledgements

This project was developed as part of the React.js learning curriculum by **NxtWave CCBP**.

---

**Built with React.js**
