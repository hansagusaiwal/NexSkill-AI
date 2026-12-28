<div align="center">

# NexSkill AI

### Intelligent Résumé Analysis & Personalized Career Development Platform

Turn your résumé into a personalized learning roadmap, identify skill gaps, and prepare for your next technical interview.

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Machine Learning](https://img.shields.io/badge/Scikit--Learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)

![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[Features](#features) • [Screenshots](#screenshots) • [Architecture](#system-architecture) • [Machine Learning](#machine-learning) • [Installation](#getting-started) • [Documentation](#documentation)

<!-- Uncomment after deployment and replace the URL -->
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_NexSkill_AI-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://nex-skill-ai.vercel.app/)

</div>

---

## Overview

NexSkill AI is a full-stack career development platform designed to help students, graduates and aspiring developers understand their current technical skills and prepare for their target roles.

The platform combines machine learning, résumé parsing, skill matching, personalized learning plans and interactive interview practice into a single workspace.

Users can upload their résumé, select a target role, provide a job description and receive an actionable development plan based on their existing experience.

The core analysis engine runs without external generative AI APIs.

![NexSkill AI Dashboard](docs/screenshots/overview.png)

## The Problem

Students preparing for placements and technical interviews frequently struggle with questions such as:

- Which technical skills am I missing?
- How closely does my résumé match a particular job description?
- Which career roles align with my current experience?
- What should I learn next?
- How should I explain my projects during interviews?
- How can I track my preparation progress?

NexSkill AI addresses these challenges through evidence-based résumé analysis and structured career preparation.

## Project Highlights

| Metric | Details |
|---|---|
| Career profiles | 18 |
| Machine learning categories | 6 career families |
| Training dataset | 376 occupational task statements |
| Classification accuracy | 69.41% |
| Macro F1 score | 0.703 |
| Learning roadmaps | 30, 60 and 90 days |
| Interview categories | 6 |
| Automated tests | 18 |
| External generative AI dependency | None |
| Authentication | Firebase Google Sign-In and local authentication |
| Database | SQLite and PostgreSQL |

> Classification metrics are based on occupational task classification using five-fold cross-validation. They do not represent résumé accuracy, hiring probability or job readiness.

---

## Features

### 01. Intelligent Résumé Analysis

- PDF and TXT résumé processing
- Pasted résumé text support
- Technical skill extraction
- Skill alias normalization
- Education and certification detection
- Project and experience extraction
- Training and internship identification
- Document completeness checks
- Actionable résumé improvement suggestions

### 02. Skill Gap Analysis

Compare existing skills against a selected career role and job description.

The analysis identifies:

- Matched technical skills
- Missing skill mentions
- Related technical experience
- Job-specific requirements
- Learning priorities
- Suggested portfolio improvements

### 03. Machine Learning Career Recommendations

A trained machine learning classifier identifies relevant career families using descriptive résumé content.

The recommendation engine combines classifier output with skill coverage across predefined career profiles.

Supported career directions include:

- Full Stack Developer
- Frontend Developer
- Backend Developer
- AI Application Developer
- Machine Learning roles
- Data Analytics roles
- NLP roles
- Infrastructure and security roles

### 04. Personalized Learning Roadmap

Generate a structured learning plan based on the selected role, identified skill gaps and available study time.

| Duration | Study weeks | Activities |
|---|---:|---:|
| 30 days | 4 | 20 |
| 60 days | 8 | 40 |
| 90 days | 12 | 60 |

Each roadmap includes:

- Weekly learning objectives
- Daily study activities
- Practical implementation exercises
- Technical learning resources
- Knowledge checkpoints
- Self-reported implementation evidence
- Progress and streak tracking
- Portfolio and capstone activities

### 05. Résumé-Based Career Mentor

An interactive career mentor uses extracted résumé information, analysis results, project descriptions and learning progress to generate personalized guidance.

The mentor supports:

- Skill gap explanations
- Project-specific coaching
- Career role comparisons
- Résumé bullet improvement
- Daily study recommendations
- Interview preparation
- Learning plan generation
- Contextual follow-up questions

Example questions:

> Which skills should I prioritize for a Full Stack Developer role?

> How can I implement Docker in my existing project?

> Explain my project experience and suggest improvements.

> What should I study today based on my progress?

> Create a 90-day learning plan for my target role.

The mentor uses local information retrieval, intent recognition and structured response generation. It does not require a paid LLM API.

### 06. Interactive Interview Preparation

Practice interview questions generated from the selected role, résumé projects and missing technical skills.

| Interview mode | Focus |
|---|---|
| Technical | Technical concepts and implementation |
| Project-based | Architecture and personal contributions |
| Behavioural | Problem-solving and collaboration |
| HR | Communication and career goals |
| Company-focused | Target company and job requirements |
| Rapid fire | Concise technical explanations |

The answer evaluation engine provides structured feedback on:

- Question relevance
- Technical concept coverage
- Practical application
- Failure handling
- Verification and outcomes
- Answer structure

Previous attempts are saved to help users review their progress.

The evaluation uses a question-specific heuristic rubric. Technical correctness and factual claims still require independent verification.

### 07. Dashboard and Progress Tracking

- Personalized career dashboard
- Interactive skill visualization
- Learning progress indicators
- Analysis history
- Previous report comparison
- Saved mentor conversations
- Interview attempt history
- Light and dark themes
- Responsive layouts

### 08. Downloadable Career Reports

Generate downloadable PDF reports containing:

- Target role and company
- Skill coverage
- Job description matching
- Missing technical skills
- Career recommendations
- Résumé improvement suggestions
- Project evidence
- Weekly study roadmap
- Interview preparation prompts

### 09. Authentication and Account Management

- Firebase Google Sign-In
- Local email and password authentication
- Password hashing
- Server-side Firebase token verification
- Account-specific analysis history
- Session-based authentication
- Google account linking
- User profile preferences

The hosted edition defaults to invited Google accounts. Set `NEXSKILL_PUBLIC_LOGIN=1` for open registration with email/password and Google. Local development supports both methods.

---

## Screenshots

### Career Dashboard

A consolidated view of skill coverage, job requirements, technical strengths and recommended next steps.

![Career Dashboard](docs/screenshots/overview.png)

### Personalized Learning Roadmap

A structured weekly preparation plan with practical activities and progress tracking.

![Learning Roadmap](docs/screenshots/roadmap.png)

### Career Mentor

Contextual career guidance based on résumé information and learning priorities.

![Career Mentor](docs/screenshots/mentor.png)

### Interview Studio

Role-specific interview practice with structured answer evaluation.

![Interview Studio](docs/screenshots/practice.png)

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite |
| Styling | CSS, responsive layouts |
| Backend | Python, Flask |
| Machine Learning | Scikit-learn, TF-IDF, Logistic Regression |
| Text Processing | Regular expressions, skill normalization, section extraction |
| PDF Extraction | PyPDF |
| PDF Generation | ReportLab |
| Authentication | Firebase Authentication, Google Auth |
| Local Database | SQLite |
| Cloud Database | Neon PostgreSQL |
| Database Driver | Psycopg |
| Application Server | Waitress |
| Deployment Target | Vercel |
| Testing | Python unittest |
| Version Control | Git, GitHub |

---

## System Architecture

NexSkill AI follows a modular full-stack architecture. The React frontend communicates with Flask API endpoints, while separate Python services handle analysis, recommendations, mentoring and assessment.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Flask REST API]
    B --> D[Firebase Authentication]
    D --> C

    C --> E[Resume Parser]
    C --> F[Career Analysis Engine]
    C --> G[Career Mentor]
    C --> H[Interview Evaluator]

    E --> I[Skill Extraction]
    I --> F

    F --> J[Trained ML Classifier]
    F --> K[Skill Matching]
    F --> L[Roadmap Generator]

    C --> M[(Database)]
    M --> N[SQLite - Local]
    M --> O[PostgreSQL - Hosted]

    C --> P[PDF Report Generator]
```

### Application Workflow

```mermaid
flowchart TD
    A[Upload Resume] --> B[Extract Text and Sections]
    B --> C[Identify Skills and Projects]
    C --> D[Compare Target Role]
    D --> E[Analyse Job Description]
    E --> F[Generate Career Recommendations]
    F --> G[Create Learning Roadmap]
    G --> H[Career Mentoring]
    G --> I[Interview Practice]
    H --> J[Track Progress]
    I --> J
    J --> K[Download Career Report]
```

---

## Machine Learning

### Model Objective

The machine learning component classifies occupational descriptions into broad career families and contributes to personalized career recommendations.

The training pipeline is included in the repository for reproducibility.

### Dataset

The classifier uses a curated subset of the O*NET 30.0 occupational database.

| Dataset property | Value |
|---|---|
| Source | O*NET 30.0 |
| Occupational task statements | 376 |
| Selected occupations | 18 |
| Classification categories | 6 |
| Language | English |
| Validation method | Stratified five-fold cross-validation |

### Classification Categories

1. Data Engineering
2. Data Science
3. IT Infrastructure
4. Information Security
5. Software and Quality Assurance
6. Web and Interface Design

### Training Pipeline

```mermaid
flowchart LR
    A[O*NET Dataset] --> B[Text Preprocessing]
    B --> C[TF-IDF Features]
    C --> D[Logistic Regression]
    D --> E[Cross-Validation]
    E --> F[Model Export]
    F --> G[Local Inference]
```

### Model Configuration

- Character-level TF-IDF features
- Character n-grams of length 3–4
- Class-balanced Logistic Regression
- Stratified five-fold cross-validation
- Random seed of 42
- Lightweight JSON model export

### Model Performance

| Metric | Previous Model | Current Model |
|---|---:|---:|
| Accuracy | 65.96% | **69.41%** |
| Macro F1 Score | 0.669 | **0.703** |
| Feature extraction | Word TF-IDF | Character TF-IDF |
| Validation folds | 5 | 5 |

The updated model improved classification accuracy by approximately **3.45 percentage points** on the same occupational-task benchmark.

Several feature configurations were evaluated during development. These results are exploratory and have not been independently validated on a separate résumé dataset.

### Career Recommendation Logic

Career profile ranking combines two signals.

| Component | Contribution |
|---|---:|
| Role-specific skill coverage | Up to 90 points |
| Predicted career family ranking | Up to 10 points |

This approach combines explicit technical skill evidence with statistical career classification.

### Reproducibility

The repository includes:

- [Training Dataset](ai-engine/data/tasks.csv)
- [Training Pipeline](ai-engine/training/train.py)
- [Trained Model](ai-engine/models/roles.json)
- [Baseline Evaluation](ai-engine/models/baseline.json)
- [Current Evaluation](ai-engine/models/evaluation.json)
- [Model Documentation](docs/MODEL.md)

---

## Scoring Methodology

NexSkill AI separates skill coverage, job matching and document completeness into independent measurements.

### Skill Coverage

```text
Matched target skills
────────────────────────────── × 100
Total recognized target skills
```

The target skill set combines the selected role requirements and recognized job description skills.

### Job Description Match

```text
Matched job description skills
─────────────────────────────── × 100
Total recognized job skills
```

### Document Completeness

The application evaluates six document indicators.

- Email address
- Education section
- Skills section
- Project or experience section
- Action-oriented language
- Quantifiable achievements

Each indicator contributes equally to the document completeness score.

### Example Analysis

Using the included fictional sample résumé:

| Parameter | Result |
|---|---|
| Target role | Full Stack Developer |
| Job requirements | React, Docker, TypeScript, SQL, Git |
| Matched job skills | 3 of 5 |
| Job description match | 60% |
| Overall skill coverage | 73% |

Skill matching measures recognized mentions. It cannot independently establish proficiency, practical experience or hiring eligibility.

---

## Project Structure

```text
NexSkill-AI/
│
├── ai-engine/
│   ├── app.py
│   ├── requirements.txt
│   │
│   ├── data/
│   │   ├── sample.txt
│   │   └── tasks.csv
│   │
│   ├── models/
│   │   ├── roles.json
│   │   ├── baseline.json
│   │   └── evaluation.json
│   │
│   ├── services/
│   │   ├── analysis.py
│   │   ├── careers.py
│   │   ├── catalog.py
│   │   ├── cloud.py
│   │   ├── google_login.py
│   │   ├── interview.py
│   │   ├── mentor.py
│   │   ├── model.py
│   │   ├── parser.py
│   │   ├── pdf.py
│   │   └── roadmap.py
│   │
│   └── training/
│       ├── train.py
│       └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── Workspace.jsx
│   │   ├── Studio.jsx
│   │   ├── google.js
│   │   └── style.css
│   ├── package.json
│   └── vite.config.js
│
├── public/
│   ├── assets/
│   └── index.html
│
├── docs/
│   ├── screenshots/
│   ├── DEPLOY.md
│   ├── GOOGLE.md
│   ├── MODEL.md
│   ├── schema.sql
│   └── sample-resume.pdf
│
├── tests/
│   └── test_app.py
│
├── tools/
│   └── check_git.py
│
├── app.py
├── requirements.txt
├── firebase.web.example.json
├── Start-NexSkill.cmd
├── .gitignore
├── .vercelignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11 or 3.12
- Git
- Node.js 22.12+ or 24 for frontend development
- Firebase project for optional Google authentication

The compiled frontend and trained model are included. Node.js and model retraining are unnecessary for the standard local setup.

### 1. Clone the Repository

```bash
git clone https://github.com/hansagusaiwal/NexSkill-AI.git
cd NexSkill-AI
```

### 2. Quick Start on Windows

Run the included launcher from PowerShell.

```powershell
.\Start-NexSkill.cmd
```

The launcher creates a Python virtual environment, installs the required dependencies and starts the application.

Open [http://localhost:5050](http://localhost:5050).

### 3. Manual Installation

#### Windows

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r ai-engine\requirements.txt
.\.venv\Scripts\python.exe ai-engine\app.py
```

#### macOS / Linux

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r ai-engine/requirements.txt
python ai-engine/app.py
```

### 4. Run Your First Analysis

1. Create a local account.
2. Select a target career role.
3. Upload a résumé or choose the sample résumé.
4. Enter an optional target company and job description.
5. Select your preferred learning duration.
6. Generate your analysis.
7. Explore the roadmap, mentor and interview studio.

A fictional résumé is available for testing.

[Download Sample Résumé](docs/sample-resume.pdf)

---

## Frontend Development

To modify the React application, navigate to the frontend directory.

```bash
cd frontend
npm ci
npm run dev
```

Keep the Flask server running on port 5050.

### Production Build

```bash
npm run build
```

The compiled frontend is generated in the root `public/` directory.

Commit the updated production assets when preparing a deployment.

---

## Google Authentication

NexSkill AI supports Google Sign-In through Firebase Authentication.

### Configuration

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Firebase web application.
3. Enable Google as an authentication provider.
4. Add the appropriate authorized domains.
5. Create a local Firebase configuration file.

```powershell
Copy-Item firebase.web.example.json firebase.web.json
```

Configure the following values using your Firebase web application settings.

```json
{
  "apiKey": "YOUR_FIREBASE_WEB_API_KEY",
  "authDomain": "YOUR_PROJECT_ID.firebaseapp.com",
  "projectId": "YOUR_PROJECT_ID",
  "appId": "YOUR_FIREBASE_APP_ID"
}
```

The backend verifies Firebase ID tokens before creating an authenticated application session.

Never include Firebase Admin SDK credentials, private keys or service account files in this configuration.

See [Google Authentication Setup](docs/GOOGLE.md) for complete instructions.

---

## Database Design

NexSkill AI supports two database environments.

| Environment | Database |
|---|---|
| Local development | SQLite |
| Hosted deployment | PostgreSQL through Neon |

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o| IDENTITIES : links
    USERS ||--o{ REPORTS : creates
    REPORTS ||--o| ACTIVITY : stores

    USERS {
        int id PK
        string name
        string email
        string password
        string goal
        int minutes
    }

    IDENTITIES {
        string project
        string uid
        int owner FK
    }

    REPORTS {
        int id PK
        int owner FK
        string created
        text body
        text done
        text chat
    }

    ACTIVITY {
        int report_id PK
        text payload
    }
```

The database stores user preferences, linked identities, analysis reports, completed activities, mentor conversations and interview attempts.

Local and hosted workspaces are independent.

---

## API Overview

The Flask backend exposes application endpoints for authentication, analysis and user activity.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Application health check |
| GET | `/api/state` | Current user and report history |
| POST | `/api/register` | Create a local account |
| POST | `/api/login` | Authenticate a local account |
| POST | `/api/google` | Verify Firebase identity |
| POST | `/api/logout` | End the current session |
| POST | `/api/upload` | Analyze résumé content |
| GET | `/api/report/<id>` | Retrieve an analysis report |
| POST | `/api/report/<id>/task` | Update roadmap progress |
| POST | `/api/report/<id>/chat` | Request career guidance |
| POST | `/api/report/<id>/practice` | Evaluate an interview answer |
| GET | `/api/report/<id>/pdf` | Download a PDF report |
| POST | `/api/report/<id>/delete` | Delete an analysis report |

Protected endpoints require an authenticated session. Mutating requests also require the application's custom request header.

---

## Testing

The automated test suite covers application functionality and regression scenarios.

### Run Tests

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

### Test Coverage Areas

- Authentication and logout
- Account-specific data isolation
- Firebase identity verification with mocked responses
- Résumé parsing
- Skill alias normalization
- Job description matching
- ML model inference
- Mentor context handling
- Roadmap progress
- Weekly checkpoints
- Interview answer relevance
- PDF report generation
- Invalid input handling
- Report deletion

### Validation Summary

| Validation | Result |
|---|---|
| Automated application tests | 18 passed |
| PostgreSQL integration checks | Passed in local test environment |
| Frontend production build | Successful |
| Desktop interface testing | Verified |
| Mobile layout testing | Verified |

---

## Model Retraining

The exported model is included with the application.

Developers can reproduce the training process using a separate environment.

```powershell
cd ai-engine

py -3.12 -m venv .train

.\.train\Scripts\python.exe -m pip install -r training\requirements.txt

.\.train\Scripts\python.exe training\train.py
```

The training pipeline regenerates the exported model and evaluation metrics.

Restart the application after retraining.

Further implementation details are available in the [Model Documentation](docs/MODEL.md).

---

## Deployment

The application includes configuration for a Vercel-hosted portfolio edition with Neon PostgreSQL and Firebase Authentication.

### Deployment Stack

| Service | Responsibility |
|---|---|
| GitHub | Source control |
| Vercel | Application hosting |
| Neon | Persistent PostgreSQL storage |
| Firebase | Google authentication |

### Required Environment Variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXSKILL_SECRET` | Application session signing key |
| `FIREBASE_WEB_JSON` | Firebase web application configuration |
| `ALLOWED_EMAILS` | Invited Google addresses for private mode |
| `NEXSKILL_PUBLIC_LOGIN` | Set to 1 for public sign-up and sign-in |

### Deployment Steps

1. Create a dedicated Neon PostgreSQL database.
2. Execute the included database schema.
3. Import the GitHub repository into Vercel.
4. Select Flask as the framework.
5. Keep the repository root as the project directory.
6. Configure production environment variables.
7. Deploy the application.
8. Add the production hostname to Firebase authorized domains.
9. Verify authentication and database persistence.

[Database Schema](docs/schema.sql) • [Complete Deployment Guide](docs/DEPLOY.md)

---

## Security and Privacy

The application includes the following safeguards:

- Password hashing through Werkzeug
- Server-side Firebase token verification
- Account-specific report access
- Session-based authentication
- File type and upload size restrictions
- Optional invitation controls and public sign-in rate limits
- Sensitive-file exclusions
- Git credential pattern checking
- Report deletion functionality

### Local Data Storage

Local application records are stored in:

```text
%USERPROFILE%\.nexskill\workspace.sqlite3
```

The original résumé file is discarded after processing. Extracted résumé information, analysis results, conversations and practice responses are retained in the selected database.

The local SQLite database is not encrypted. Users should protect access to their device and database files.

The hosted edition processes uploaded information on the server and stores application records in PostgreSQL.

### Pre-Commit Security Check

After staging changes, run:

```bash
python tools/check_git.py
```

The included scanner checks staged files for common credential patterns and restricted paths. Manual review is still required.

---

## Engineering Decisions

| Decision | Motivation |
|---|---|
| Python-based analysis engine | Integrate text processing, ML inference and backend services |
| React frontend | Build reusable, interactive user interfaces |
| Character-level TF-IDF | Capture variations in technical terminology |
| Logistic Regression | Provide lightweight and reproducible classification |
| JSON model export | Reduce runtime machine learning dependencies |
| Local career mentor | Provide structured guidance without generative API costs |
| SQLite support | Simplify local installation |
| PostgreSQL support | Enable persistent hosted storage |
| Modular services | Keep individual application responsibilities maintainable |

---

## Challenges and Solutions

### Reducing External API Dependency

Earlier versions relied on external generative AI services for résumé analysis.

The current implementation combines a trained classifier, deterministic skill matching and contextual mentoring to support core functionality without external generative AI credentials.

### Improving Résumé Extraction

PDF text extraction can introduce inconsistent spacing, fragmented headings and ambiguous skill mentions.

The parser applies normalization, section detection and technical skill aliases to improve extraction reliability.

### Improving Interview Evaluation

Simple keyword matching can reward irrelevant answers containing action verbs or numerical claims.

The current evaluation checks question relevance before awarding points for additional writing and implementation criteria.

### Supporting Persistent Deployment

The local application uses SQLite for development. The hosted edition introduces PostgreSQL storage and a configurable session signing key to support persistence across deployments.

---

## Current Limitations

- Scanned résumés require OCR before analysis.
- The current parser primarily supports English-language résumés.
- Skill detection cannot independently verify practical proficiency.
- Career classification is trained on a limited occupational dataset.
- The mentor provides structured guidance through supported intents.
- Interview evaluation cannot guarantee technical correctness.
- Company-specific recommendations depend on user-provided information.
- Public email registrations have no email verification or password recovery. Use sample data for demonstrations.

---

## Future Roadmap

### Machine Learning and NLP

- [ ] Expand the occupational training dataset
- [ ] Evaluate semantic résumé and job description similarity
- [ ] Introduce sentence embedding-based recommendations
- [ ] Improve contextual skill detection
- [ ] Evaluate models against independently annotated résumés
- [ ] Add explainable prediction visualizations

### Career Development

- [ ] Adaptive learning recommendations
- [ ] Personalized coding assessments
- [ ] Voice-based mock interviews
- [ ] Technical answer evaluation with reference material
- [ ] Company-specific preparation resources
- [ ] GitHub portfolio analysis
- [ ] Résumé version comparison

### Platform Improvements

- [ ] OCR support for scanned documents
- [ ] Multilingual résumé analysis
- [ ] Automated CI testing
- [ ] API rate limiting
- [ ] Account deletion and retention controls
- [ ] Accessibility improvements
- [ ] Expanded deployment monitoring

---

## Documentation

| Document | Description |
|---|---|
| [Deployment Guide](docs/DEPLOY.md) | Vercel and Neon configuration |
| [Firebase Setup](docs/GOOGLE.md) | Google authentication integration |
| [Model Documentation](docs/MODEL.md) | Dataset, methodology and limitations |
| [Database Schema](docs/schema.sql) | PostgreSQL table definitions |
| [Sample Résumé](docs/sample-resume.pdf) | Fictional résumé for testing |
| [UI License Notices](docs/UI-LICENSES.txt) | Third-party interface dependencies |

---

## Dataset Attribution

This project incorporates information from the O*NET 30.0 Database by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA).

The included occupational data is used under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/).

O*NET® is a trademark of USDOL/ETA. USDOL/ETA has not approved, endorsed or tested the modifications made in this project.

- [O*NET Resource Center](https://www.onetcenter.org/)
- [O*NET Database License](https://www.onetcenter.org/license_db.html)

---

## Author

### Hansa Gusaiwal

Computer Engineering Undergraduate | Full Stack Developer | AI & Machine Learning Enthusiast

Interested in building intelligent web applications that combine full-stack engineering, machine learning and practical problem-solving.

[![GitHub](https://img.shields.io/badge/GitHub-Hansa_Gusaiwal-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hansagusaiwal)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hansa_Gusaiwal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hansa-gusaiwal/)

---

<div align="center">

**NexSkill AI**

Helping students turn identified skill gaps into practical learning goals.

If you find this project useful, consider giving it a star.

</div>
