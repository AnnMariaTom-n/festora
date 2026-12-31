
# FESTORA – College Fest Management Website

## 1. Project Overview

Festora is a college fest management website designed to bring college events together on a single platform.

It provides users with an easy way to explore campus events, discover activities and stay connected with college celebrations.

## 2. Features

- Modern and responsive homepage
- Interactive navigation bar
- College event display
- Event categories
- Backend API integration
- Frontend and backend containerisation
- Production-ready frontend using Nginx

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Web Server | Nginx |
| Containerisation | Docker |
| Container Management | Docker Compose |
| Version Control | Git and GitHub |
| CI/CD | GitHub Actions |
| Deployment Target | AWS EC2 |

## 4. Project Structure

```text
Festora/
│
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── docker-compose.yml
└── README.md
```

## 5. Dockerisation

Both frontend and backend are packaged as separate Docker images.

The frontend uses a multi-stage Docker build:
- Node.js Alpine is used to build the React application.
- Nginx Alpine serves the production build.

The backend uses Node.js Alpine and installs only production dependencies.

Docker Compose manages both containers and their communication.

### Running the Project

**Prerequisites**
- Git
- Docker Desktop

**Step 1: Clone the repository**

```bash
git clone https://github.com/AnnMariaTom-n/festora.git
```

**Step 2: Navigate to the project directory**

```bash
cd festora
```

**Step 3: Build and start containers**

```bash
docker compose up --build -d
```

**Step 4: Open the website**

```text
http://localhost:5173
```

**Step 5: Test the backend API**

```text
http://localhost:5173/api/events
```

Nginx forwards API requests to the backend container through the Docker network.

**Step 6: Stop the containers**

```bash
docker compose down
```

## 6. CI/CD Using GitHub Actions

Festora uses GitHub Actions to automate the Docker image build process.

The workflow is stored at:

```text
.github/workflows/ci-cd.yml
```

The workflow is triggered by:
- Push events to the main branch.
- Pull requests targeting the main branch.

### Automated Workflow Steps

1. Checkout the GitHub repository.
2. Set up Docker Buildx.
3. Build the backend Docker image.
4. Build the frontend Docker image.

This automates the image-building process and helps verify application changes.

**Note:** Automated AWS EC2 deployment is a pending implementation step.

## 7. AWS Deployment

AWS EC2 is the planned hosting environment for Festora.

The deployment configuration will use:
- Amazon EC2 for application hosting.
- AWS VPC for network configuration.
- Docker containers for running the application.

The live deployment and verification will be documented after successful deployment.

## 8. Testing and Verification

The application has been tested locally.

Verified:
- Frontend loads successfully.
- Backend API responds through the frontend proxy.
- Frontend and backend Docker containers run successfully.
- Docker image sizes have been optimized.
- GitHub Actions successfully builds both Docker images.

## 9. Project Repository

GitHub Repository:

https://github.com/AnnMariaTom-n/festora

---

**FESTORA – Make Memories. Create Moments. Celebrate Together.**
