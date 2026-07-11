# 🌦️ Dockerized React Weather App

A production-ready **React Weather Application** containerized using **Docker** and **Docker Compose**, optimized with a **multi-stage Docker build**, served by **Nginx**, and deployed on **AWS EC2**.

---

## 🚀 Features

- 🌍 Search weather by city
- 🌡️ Real-time weather information
- 🎨 Responsive and modern UI
- 🐳 Dockerized application
- 📦 Multi-stage Docker build
- ⚡ Optimized production image
- 🌐 Nginx as production web server
- ☁️ Docker Compose support
- 🚀 Deployed on AWS EC2
- 📤 Docker Hub integration

---

## 🛠️ Tech Stack

### Frontend
- React
- CSS
- OpenWeather API

### DevOps
- Docker
- Docker Compose
- Nginx
- Docker Hub
- AWS EC2

---

# 📂 Project Structure

```text
weather-app/
│
├── public/
├── src/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── package-lock.json
└── README.md
```

---

# 🏗️ Architecture

```
                User
                  │
                  ▼
             AWS EC2 Instance
                  │
                  ▼
        Docker Compose
                  │
                  ▼
          Nginx Container
                  │
                  ▼
      React Production Build
                  │
                  ▼
        OpenWeather API
```

---

# 🐳 Docker Workflow

```
React Source Code
        │
        ▼
 Dockerfile (Multi Stage)
        │
        ▼
 Docker Image
        │
        ▼
 Docker Hub
        │
        ▼
 AWS EC2
        │
        ▼
 Docker Compose
        │
        ▼
 Browser
```

---

# 🚀 Run Locally

### Clone Repository

```bash
git clone https://github.com/Riya-te/dockerized-react-weather-app.git
```

```bash
cd weather-app
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

---

# 🐳 Build Docker Image

```bash
docker build -t weather-app .
```

---

# ▶️ Run Docker Container

```bash
docker run -d \
-p 3000:3000 \
--name weather-app \
weather-app
```

---

# 🐳 Docker Compose

Start Application

```bash
docker compose up -d
```

Stop Application

```bash
docker compose down
```

---

# 🚀 Production Build

This project uses a **multi-stage Docker build**.

### Builder Stage

- Node.js Alpine
- Install dependencies
- Build React application

### Production Stage

- Nginx Alpine
- Serve optimized React build

Benefits:

- Smaller image size
- Faster startup
- Lower memory usage
- Better security

---

# ☁️ Deployment

The application is deployed on **AWS EC2**.

Deployment workflow:

```
GitHub
   │
   ▼
Docker Build
   │
   ▼
Docker Hub
   │
   ▼
AWS EC2
   │
   ▼
Docker Compose
   │
   ▼
Nginx
   │
   ▼
Weather App
```

---

# 📸 Screenshots

### Home Page

_Add your screenshot here_

---

# 📦 Docker Image

Pull image from Docker Hub

```bash
docker pull <your-dockerhub-username>/weather-app:latest
```

Run

```bash
docker run -d -p 80:80 <your-dockerhub-username>/weather-app:latest
```

---

# 🔧 Future Improvements

- GitHub Actions CI/CD
- Kubernetes Deployment
- Helm Charts
- HTTPS with Nginx
- AWS Load Balancer
- Monitoring with Prometheus & Grafana

---

# 👩‍💻 Author

**Riya**

GitHub: https://github.com/Riya-te

---

## ⭐ If you like this project, give it a Star!