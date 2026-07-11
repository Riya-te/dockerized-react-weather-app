# 🌦️ Dockerized React Weather App

A production-ready **React Weather Application** containerized using **Docker**, optimized with **multi-stage Docker builds**, served using **Nginx**, managed with **Docker Compose**, and deployed on **AWS EC2**.

---

## 🚀 Features

- 🌍 Search weather by city
- 🌡️ Real-time weather information
- 🎨 Responsive UI
- 🐳 Dockerized application
- 📦 Multi-stage Docker Build
- ⚡ Optimized Production Image
- 🌐 Nginx Web Server
- ☁️ Docker Compose
- 🚀 AWS EC2 Deployment
- 📤 Docker Hub Integration

---

# 🛠 Tech Stack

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
dockerized-react-weather-app/
│
├── weather-app/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .dockerignore
│   ├── package.json
│   └── screenshots/
│
└── README.md
```

---

# 🏗 Architecture

```text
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

```text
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

# 📸 Screenshots

## Weather Application

![Weather App](weather-app/screenshots/ec2-browser.png)

---

## Docker Images

Shows the optimized production image created using a multi-stage Docker build.

![Docker Images](weather-app/screenshots/docker_images.png)

---

## Running Docker Container

Running the production container.

![Docker Container](weather-app/screenshots/docker_container.png)

---

## Multi-Stage Docker Build

Docker image build process.

![Multi Stage Dockerfile](weather-app/screenshots/multi-stage_dockerfile.png)

---

## Docker Compose

Application managed using Docker Compose.

![Docker Compose](weather-app/screenshots/docker-compose_terminal.png)

---

## AWS EC2 Instance

EC2 instance hosting the application.

![EC2 Instance](weather-app/screenshots/Ec2_instances.png)

---

# 🚀 Run Locally

Clone Repository

```bash
git clone https://github.com/Riya-te/dockerized-react-weather-app.git
```

```bash
cd dockerized-react-weather-app/weather-app
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm start
```

---

# 🐳 Docker

Build Image

```bash
docker build -t weather-app .
```

Run Container

```bash
docker run -d -p 3000:3000 --name weather-app weather-app
```

---

# 🐳 Docker Compose

Start

```bash
docker compose up -d
```

Stop

```bash
docker compose down
```

---

# ☁️ Deploy on AWS EC2

Pull Docker Image

```bash
docker pull riuu1110/weather-app:latest
```

Run Container

```bash
docker run -d \
--name weather-app \
-p 80:80 \
--restart unless-stopped \
riuu1110/weather-app:latest
```

---

# 🚀 Production Optimization

This project uses a **multi-stage Docker build**.

### Builder Stage

- Node.js Alpine
- Install Dependencies
- Build React Application

### Production Stage

- Nginx Alpine
- Serve Optimized React Build

### Benefits

- Reduced Docker image size
- Faster deployment
- Improved security
- Better performance

---

# 📦 Docker Hub

```bash
docker pull riuu1110/weather-app:latest
```

---

# 🔮 Future Improvements

- GitHub Actions CI/CD
- Kubernetes Deployment
- Helm Charts
- Nginx Reverse Proxy
- HTTPS using Let's Encrypt
- AWS Load Balancer
- Prometheus & Grafana Monitoring

---

# 👩‍💻 Author

**Riya**

GitHub: https://github.com/Riya-te

Docker Hub: https://hub.docker.com/u/riuu1110

---

⭐ If you found this project helpful, consider giving it a star!
