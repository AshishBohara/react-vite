# SonarCloud Setup (Easiest)

## Quick Setup in 3 Steps

### Step 1: Sign Up for SonarCloud

1. Go to [https://sonarcloud.io](https://sonarcloud.io)
2. Click **Log in with GitHub** (or your preferred provider)
3. Authorize SonarCloud

### Step 2: Create a Token

1. Go to https://sonarcloud.io/account/security
2. Click **Generate Tokens**
3. Name it `react-vite` and click **Generate**
4. **Copy the token** (you'll need it in Step 3)

### Step 3: Update Configuration

Edit `sonar-project.properties`:

```properties
sonar.projectKey=react-vite
sonar.organization=YOUR_ORGANIZATION_KEY
sonar.host.url=https://sonarcloud.io
sonar.token=YOUR_TOKEN_HERE
```

Replace:

- `YOUR_ORGANIZATION_KEY` - Your SonarCloud organization key (visible in your account)
- `YOUR_TOKEN_HERE` - The token you just generated

### Step 4: Run Analysis

```bash
npm run sonar
```

### Step 5: View Results

Go to your SonarCloud dashboard to see code quality metrics!

---

## Alternative: Using Draft PR Analysis (Free)

If you have a GitHub repo, SonarCloud can analyze PRs for free:

```bash
npm run sonar -- -Dsonar.pullrequest.key=1 -Dsonar.pullrequest.branch=feature
```

---

## Troubleshooting

**Error: "Failed to fetch server version"**

- Ensure your token is correct
- Check organization key matches your SonarCloud account

**Error: "Project not found"**

- First push your code to GitHub
- The project will auto-create on first analysis

---

## For Local SonarQube (Advanced)

If you prefer local installation, use Docker:

```bash
docker run -d --name sonarqube -p 9000:9000 sonarqube:latest
```

Then update `sonar-project.properties`:

```properties
sonar.host.url=http://localhost:9000
sonar.login=admin
sonar.password=admin
```

Wait 2-3 minutes for server to start, then:

```bash
npm run sonar
```

Visit [http://localhost:9000](http://localhost:9000) to see results
