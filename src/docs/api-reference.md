# API Reference

This document provides a comprehensive overview of the available API endpoints and their usage.

## Authentication
### POST /api/login
- **Description**: Authenticates a user and returns a bearer token.
- **Request Body**:
  - `username`: string
  - `password`: string
- **Responses**:
  - `200`: Successful login, returns token
  - `401`: Unauthorized

## User Management
### GET /api/users
- **Description**: Retrieves a list of all users.
- **Responses**:
  - `200`: A list of users

### POST /api/users
- **Description**: Creates a new user.
- **Request Body**:
  - `username`: string
  - `email`: string
- **Responses**:
  - `201`: User created

## Project Management
### GET /api/projects
- **Description**: Retrieves a list of all projects.
- **Responses**:
  - `200`: A list of projects

### POST /api/projects
- **Description**: Creates a new project.
- **Request Body**:
  - `name`: string
  - `description`: string
- **Responses**:
  - `201`: Project created