# FESTORA – College Fest Management Website

## Project Overview

Festora is a college fest management website designed to bring
college events together in one platform.

It allows users to explore different events and discover
campus activities.

## Technologies Used

- Frontend: React.js
- Backend: Node.js
- Backend Framework: Express.js
- Containerization: Docker
- Container Management: Docker Compose
- Version Control: Git and GitHub

## Project Structure

Festora/
├── backend/
│   ├── Dockerfile
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── Dockerfile
│   ├── src/
│   └── package.json
│
├── docker-compose.yml
└── README.md

## Features

- Modern and responsive homepage
- College event display
- Backend API integration
- Docker-based application setup

## Running the Project Using Docker

### Prerequisites

- Docker Desktop
- Git

### Steps

1. Clone the repository:

   git clone https://github.com/AnnMariaTom-n/festora.git

2. Navigate to the project folder:

   cd festora

3. Build and start the containers:

   docker compose up --build

4. Open the website:

   http://localhost:5173/

5. Access the backend API:

   http://localhost:5000/api/events

### Stop the Containers

Run:

docker compose down

## Project Repository

https://github.com/AnnMariaTom-n/festora
