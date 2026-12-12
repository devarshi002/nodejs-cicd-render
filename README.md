# Node.js CI/CD Pipeline using GitHub Actions & Render

![Node.js](https://img.shields.io/badge/Node.js-22-green)
![Express](https://img.shields.io/badge/Express-5.x-lightgrey)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-blue)
![Deployment](https://img.shields.io/badge/Deployment-Render-purple)
![Status](https://img.shields.io/badge/Status-Live-success)

A hands-on DevOps project demonstrating the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline for a Node.js application using **GitHub Actions and Render**.

The project automates code validation, executes application tests, and deploys changes to a live production environment only after successful CI checks.

## Live Application

**Production URL:** https://nodejs-cicd-render.onrender.com

**Health Check:** https://nodejs-cicd-render.onrender.com/health

## Project Objectives

- Build a REST API using Node.js and Express.
- Manage application source code using Git and GitHub.
- Implement automated CI using GitHub Actions.
- Execute unit tests automatically on every push and pull request to the main branch.
- Deploy the application to Render.
- Configure CI-gated automatic deployment.
- Verify production application health.
- Test deployment protection by intentionally introducing a failing test.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Actions | CI automation |
| Node.js Test Runner | Automated testing |
| Render | Cloud hosting and deployment |
| GitHub Codespaces | Cloud development environment |

## Architecture

```text
          Developer
              |
              |
        Write Application
              |
              v
       GitHub Repository
              |
          Git Push
              |
              v
       GitHub Actions
              |
       Continuous Integration
              |
       +------+------+
       |             |
   npm ci          npm test
       |             |
       +------+------+
              |
       CI Checks Passed?
              |
         +----+----+
         |         |
        Yes        No
         |         |
         v         v
       Render    Deployment
      Deployment   Blocked
         |
         v
    Production
    Application
         |
         v
     Health Check
      /health
```

## Project Structure

```text
nodejs-cicd-render/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── test/
│   └── server.test.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Application Development

Created a simple Express.js application with two REST API endpoints.

### 1. Home Endpoint

```http
GET /
```

Sample response:

```json
{
  "message": "Node.js CI/CD Application",
  "status": "Running",
  "environment": "production"
}
```

### 2. Health Check Endpoint

```http
GET /health
```

Sample response:

```json
{
  "status": "healthy",
  "uptime": 123.45
}
```

The health endpoint is used to verify application availability in the production environment.

## Continuous Integration (CI)

Implemented GitHub Actions to automate the CI process.

Workflow file:

`.github/workflows/ci.yml`

### Workflow Configuration

```yaml
name: Node.js CI Pipeline

on:
  push:
    branches:
      - main

  pull_request:
    branches:
      - main

jobs:
  test:
    name: Build and Test
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run automated tests
        run: npm test
```

### CI Pipeline Execution

Whenever code is pushed to the `main` branch or a pull request targets `main`, GitHub Actions automatically executes the workflow.

**Pipeline stages:**

1. Checkout source code from GitHub.
2. Configure Node.js environment.
3. Install dependencies using `npm ci`.
4. Execute automated tests using `npm test`.
5. Report pipeline success or failure.

## Automated Testing

Used the built-in Node.js test runner (`node:test`) to validate application functionality.

Implemented two automated API tests:

| Test Case | Expected Result |
|---|---|
| Home endpoint | HTTP 200 |
| Health endpoint | HTTP 200 and healthy status |

Run tests locally:

```bash
npm test
```

Expected result:

```text
tests 2
pass 2
fail 0
```

The tests start an isolated Express server on a dynamically allocated port and close it after execution.

## Continuous Deployment (CD)

Deployed the Node.js application using Render.

### Deployment Configuration

| Configuration | Value |
|---|---|
| Platform | Render |
| Service Type | Web Service |
| Runtime | Node.js |
| Repository | nodejs-cicd-render |
| Branch | main |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/health` |

### CI-Gated Auto Deployment

Configured Render Auto-Deploy to:

**After CI Checks Pass**

This ensures that deployment waits for the required GitHub Actions checks to pass.

Deployment flow:

- Code is pushed to GitHub.
- GitHub Actions executes the CI workflow.
- If CI succeeds, Render can proceed with deployment.
- If CI fails, the new deployment is prevented.
- The existing production version remains available.

## Deployment Failure Protection Experiment

To validate the deployment protection mechanism, an intentional test failure was introduced.

Temporary test:

```javascript
test("Intentional failure test", () => {
  assert.equal(1, 2);
});
```

### Observed Results

| Experiment | Result |
|---|---|
| Intentional test failure | Failed |
| GitHub Actions workflow | Failed |
| New Render deployment | Not triggered |
| Existing production application | Remained active |
| Production health check | HTTP 200 |

After the experiment, the temporary failing test was removed to restore the successful CI pipeline.

This demonstrated the importance of CI-gated deployments in protecting production environments.

## How to Run Locally

### Prerequisites

- Node.js 22 or compatible version
- npm
- Git
- GitHub account

### Step 1: Clone Repository

```bash
git clone https://github.com/devarshi002/nodejs-cicd-render.git

cd nodejs-cicd-render
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Application

```bash
npm start
```

Application runs on:

```text
http://localhost:3000
```

### Step 4: Test Application

```bash
npm test
```

## Useful Git Commands

```bash
git status

git add .

git commit -m "Update application"

git push origin main
```

## Key DevOps Concepts Learned

Through this project, I gained practical experience with:

- Continuous Integration and Continuous Deployment.
- Git and GitHub version control.
- GitHub Actions workflow automation.
- YAML-based pipeline configuration.
- Linux-based GitHub-hosted runners.
- Dependency management using npm.
- Automated API testing.
- Cloud application deployment.
- CI-gated deployment strategies.
- Production health checks.
- Troubleshooting failed CI pipelines.
- Preventing unsuccessful changes from reaching production.

## Future Improvements

- Containerize the application using Docker.
- Implement deployment using Docker images.
- Integrate Prometheus and Grafana monitoring.
- Configure deployment notifications.
- Implement rollback strategies.
- Add staging and production environments.
- Introduce additional API test cases.
- Implement security scanning in the CI pipeline.

## Project Links

- **GitHub Repository:** https://github.com/devarshi002/nodejs-cicd-render
- **Live Application:** https://nodejs-cicd-render.onrender.com
- **Health Endpoint:** https://nodejs-cicd-render.onrender.com/health

---

**Developed as a hands-on DevOps learning project to understand and implement automated CI/CD workflows for Node.js applications.**