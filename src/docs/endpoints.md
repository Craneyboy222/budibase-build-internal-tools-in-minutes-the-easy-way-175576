# API Endpoints Documentation

## Authentication
- **POST /api/login**: User login
  - Request Body:
    - `username`: string
    - `password`: string
  - Responses:
    - `200`: Successful login
    - `401`: Unauthorized

## Users
- **GET /api/users**: Retrieve all users
  - Responses:
    - `200`: Returns a list of users

- **POST /api/users**: Create a new user
  - Request Body:
    - `username`: string
    - `email`: string
  - Responses:
    - `201`: User created successfully

## Projects
- **GET /api/projects**: Retrieve all projects
  - Responses:
    - `200`: Returns a list of projects

- **POST /api/projects**: Create a new project
  - Request Body:
    - `name`: string
    - `description`: string
  - Responses:
    - `201`: Project created successfully