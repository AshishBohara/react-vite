# SonarQube Setup Guide

## Option 1: Run SonarQube with Docker (Recommended)

### Prerequisites
- Docker installed on your machine

### Steps

1. **Start SonarQube server** (runs in background):
```bash
docker run -d --name sonarqube -p 9000:9000 sonarqube:latest
```

2. **Wait for server to start** (takes 1-2 minutes):
Open [http://localhost:9000](http://localhost:9000) in your browser

3. **Create a project in SonarQube**:
   - Log in with default credentials: **admin/admin**
   - Click "Projects" → "Create Project"
   - Set project key as `react-vite`

4. **Install SonarQube Scanner** (if not installed):
```bash
npm install -D sonarqube-scanner
# or globally:
npm install -g sonarqube-scanner
```

5. **Run analysis**:
```bash
npm run sonar
# or
sonar-scanner
```

6. **View results**:
   - Go to [http://localhost:9000](http://localhost:9000)
   - See your analysis results in the project dashboard

7. **Stop SonarQube** (when done):
```bash
docker stop sonarqube
docker rm sonarqube
```

---

## Option 2: Use SonarCloud (Cloud-based)

1. **Create account** at [sonarcloud.io](https://sonarcloud.io)
2. **Generate token** in your account settings
3. **Update** `sonar-project.properties`:
```properties
sonar.host.url=https://sonarcloud.io
sonar.login=YOUR_TOKEN_HERE
```

4. **Run analysis**:
```bash
npm run sonar
```

---

## Configuration Details

The `sonar-project.properties` file configures:
- **Project Key**: `react-vite`
- **Source Dir**: `src/`
- **Test Files**: `*.test.jsx` and `*.test.js`
- **Exclusions**: `node_modules/`, `dist/`, `coverage/`

## Common Commands

```bash
# Run analysis
npm run sonar

# Generate coverage report (optional)
npm run test -- --coverage

# Lint code
npm run lint

# Run tests
npm run test
```

## Troubleshooting

- **Server not accessible**: Check if Docker container is running
  ```bash
  docker ps | grep sonarqube
  ```

- **Authentication failed**: Verify token/password in `sonar-project.properties`

- **No Java**: Install Java (SonarQube requires Java 11+)
  ```bash
  java -version
  ```
