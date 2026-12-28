<div align="center">

# NexSkill AI

### From Résumé to Roadmap

**An intelligent career development platform for résumé analysis, skill-gap detection, personalized learning and interview preparation.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-00875A?style=for-the-badge&logo=vercel&logoColor=white)](https://nex-skill-ai.vercel.app/)
[![Version](https://img.shields.io/badge/Version-3.1-2563EB?style=for-the-badge)](#)
[![GitHub Actions](https://img.shields.io/github/actions/workflow/status/hansagusaiwal/NexSkill-AI/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/hansagusaiwal/NexSkill-AI/actions)
[![Last Commit](https://img.shields.io/github/last-commit/hansagusaiwal/NexSkill-AI?style=for-the-badge&color=00875A)](https://github.com/hansagusaiwal/NexSkill-AI/commits/main/)

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![Scikit Learn](https://img.shields.io/badge/Scikit--Learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=flat-square&logo=firebase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[Live Application](https://nex-skill-ai.vercel.app/) · [Features](#key-features) · [Architecture](#system-architecture) · [Machine Learning](#machine-learning) · [Installation](#getting-started) · [Documentation](#documentation)

</div>

---

![NexSkill AI Landing Page](docs/screenshots/home.png)

> [!TIP]
> **Explore NexSkill AI without creating an account.**
>
> Open the [live application](https://nex-skill-ai.vercel.app/) and select **Explore demo** to experience résumé analysis, interactive learning roadmaps, career mentoring and interview practice using a fictional sample résumé.

## Overview

NexSkill AI is a full-stack career development platform designed to help students, graduates and aspiring developers understand how their existing skills align with their target career roles.

The platform combines machine learning, natural language processing, structured skill analysis and personalized learning recommendations to transform résumé information into actionable career development plans.

Users can upload their résumé, compare it against a job description, identify missing skills, follow a structured learning roadmap and practise technical interviews using their own project experience.

The core analysis engine runs without paid generative AI APIs, making the project suitable for local development and independent deployment.

### Project highlights

| Capability | Implementation |
|---|---|
| Machine learning | Custom-trained career-family classifier |
| Training dataset | 503 occupational task statements |
| Occupational coverage | 24 occupations across 6 career families |
| Learning plans | 30, 60 and 90-day roadmaps |
| Interview preparation | 7 interview categories and timed mock practice |
| Interview evaluation | Six-criterion feedback rubric |
| Authentication | Google and verified email/password |
| Database | PostgreSQL and SQLite |
| Automated testing | 23 application tests and PostgreSQL integration checks |
| Guest access | Interactive demo without registration |
| Generative AI API dependency | None |

---

## Problem Statement

Students and early-career professionals frequently struggle to translate job requirements into a practical learning strategy.

Common challenges include:

- Identifying which technical skills are missing from a résumé.
- Understanding how existing projects align with job requirements.
- Prioritizing what to learn before applying for a position.
- Finding structured learning resources relevant to a specific role.
- Preparing interview answers using real project experience.
- Tracking progress across multiple learning activities.

Traditional résumé scoring tools often provide a percentage without explaining what the candidate should do next.

NexSkill AI connects résumé analysis with a structured development process that helps users identify gaps, build evidence and practise communicating their skills.

---

## Key Features

### 01 · Intelligent Résumé Analysis

- Upload text-based PDF and TXT résumés.
- Paste résumé content directly into the application.
- Extract technical skills and project information.
- Identify education, experience and certification sections.
- Detect relevant skill aliases and terminology.
- Evaluate résumé completeness using six document checks.
- Generate actionable résumé improvement suggestions.
- Export analysis reports as PDF documents.

### 02 · Skill-Gap and Job Description Analysis

- Compare existing skills against a selected career role.
- Analyse recognized technical requirements from job descriptions.
- Identify matched and missing skill mentions.
- Calculate role coverage and job-description alignment.
- Highlight project evidence supporting detected skills.
- Suggest additional career directions using machine learning and skill overlap.

### 03 · Personalized Learning Roadmaps

- Generate 30, 60 or 90-day learning plans.
- Customize daily learning duration.
- Prioritize missing skills.
- Access structured lessons and external learning resources.
- Complete practical exercises and knowledge checks.
- Track weekly milestones and task completion.
- Develop portfolio projects and capstone assignments.

### 04 · Context-Aware Career Mentor

The career mentor uses information from the selected résumé report, detected projects, skill gaps, learning progress and recent conversation context.

Users can ask questions such as:

- Which project should I highlight in an interview?
- What should I study today?
- How can I improve my résumé bullet points?
- Which skills am I missing for a Full Stack Developer role?
- How can I demonstrate Docker experience in my existing project?
- How should I improve my previous interview answer?

The mentor retrieves relevant evidence and generates structured guidance using contextual rules and educational templates.

It operates without an external large language model or paid AI API.

### 05 · Interview Preparation and Evaluation

Practise interview questions across multiple categories.

| Interview mode | Focus |
|---|---|
| Technical | Programming, frameworks, tools and core concepts |
| Résumé | Skills, experience and résumé claims |
| Project | Implementation decisions and project challenges |
| Behavioural | Teamwork, ownership and problem-solving |
| HR | Motivation, goals and communication |
| Company | Preparation based on the supplied company and role |
| Rapid fire | Short conceptual questions |
| Timed mock | Interview practice under time constraints |

Each submitted answer receives structured feedback, improvement suggestions and a follow-up question.

### 06 · Authentication and Personal Workspace

- Google sign-in through Firebase Authentication.
- Email and password registration.
- Email verification and resend verification.
- Forgot-password and password-reset support.
- User-specific analysis history.
- Saved learning progress and mentor conversations.
- Report deletion and account deletion.
- Separate local and hosted authentication modes.

### 07 · Interactive Guest Demo

Visitors can explore the application without registering or uploading personal documents.

The guest workspace includes:

- A fictional sample résumé.
- A preconfigured target role.
- Skill coverage and job-match analysis.
- Interactive roadmap tasks.
- Career mentoring.
- Interview practice and feedback.

Guest progress is temporary and clears when the user exits or refreshes the demo.

---

## Application Screenshots

### Résumé Analysis Dashboard

A consolidated report showing detected skills, role coverage, job alignment, project evidence and recommended improvements.

![NexSkill AI Analysis Dashboard](docs/screenshots/overview.png)

### Personalized Learning Roadmap

A structured learning plan with weekly milestones, practical exercises, study resources and progress tracking.

![NexSkill AI Learning Roadmap](docs/screenshots/roadmap.png)

### Career Mentor

Context-aware career guidance grounded in résumé content, projects and learning priorities.

![NexSkill AI Career Mentor](docs/screenshots/mentor.png)

### Interview Practice

Role-specific questions, structured answer evaluation and actionable feedback.

![NexSkill AI Interview Practice](docs/screenshots/practice.png)

---

## Technology Stack

| Layer | Technologies | Purpose |
|---|---|---|
| Frontend | React, JavaScript, HTML5, CSS3 | Interactive user interface |
| Build tooling | Vite | Frontend development and production builds |
| Backend | Python, Flask | REST API and application logic |
| Local server | Waitress | Local application serving |
| Machine learning | Scikit-learn | Model training and evaluation |
| NLP | TF-IDF, text normalization, pattern matching | Feature extraction and skill identification |
| Classification | Logistic Regression | Career-family prediction |
| Production database | PostgreSQL, Neon | Persistent hosted storage |
| Local database | SQLite | Local development and offline persistence |
| Authentication | Firebase Authentication | Google and email-based authentication |
| Database connectivity | Psycopg | PostgreSQL communication |
| PDF processing | PyPDF | Résumé text extraction |
| PDF generation | ReportLab | Downloadable analysis reports |
| Testing | Python unittest, PostgreSQL | Application and integration testing |
| CI/CD | GitHub Actions, Vercel | Automated validation and deployment |
| Version control | Git, GitHub | Source code management |

---

## System Architecture

NexSkill AI separates the frontend, authentication, application logic, machine learning inference and persistence layers.

```mermaid
flowchart TD
    A["User"] --> B["React and Vite Frontend"]

    B --> C["Flask REST API"]
    B --> D["Firebase Authentication"]

    D --> E["Identity Token"]
    E --> C

    C --> F["Resume Processing"]
    C --> G["Career Mentor"]
    C --> H["Interview Evaluation"]
    C --> I["Learning Roadmap"]

    F --> J["Skill Extraction"]
    J --> K["Career Family Classifier"]
    K --> L["Role Matching and Gap Analysis"]

    L --> M["Analysis Report"]
    M --> G
    M --> H
    M --> I

    C --> N{"Storage Mode"}

    N -->|Hosted| O[("Neon PostgreSQL")]
    N -->|Local| P[("SQLite")]

    M --> Q["PDF Report Export"]

    classDef frontend fill:#D1FAE5,stroke:#047857,color:#064E3B
    classDef backend fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef intelligence fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef storage fill:#FEF3C7,stroke:#D97706,color:#78350F

    class A,B frontend
    class C,D,E,F,Q backend
    class G,H,I,J,K,L,M intelligence
    class N,O,P storage
```

### Architectural decisions

| Decision | Reason |
|---|---|
| Flask-based API | Keeps the analysis engine and application logic within the Python ecosystem |
| React frontend | Supports interactive dashboards and reusable interface components |
| Exported JSON model | Enables lightweight inference without loading scikit-learn in production |
| Separate training environment | Keeps model-training dependencies independent from runtime dependencies |
| PostgreSQL and SQLite | Supports hosted persistence and local development |
| Firebase authentication | Provides managed identity verification and password recovery |
| Temporary guest workspace | Allows visitors to explore the application without sharing personal information |
| Prebuilt frontend assets | Simplifies production deployment on Vercel |

---

## Machine Learning

### Objective

The machine learning component identifies broad career families from occupational text.

Its predictions contribute to career recommendations alongside explicit skill coverage and role-specific requirements.

### Dataset

The model uses occupational task statements derived from the **O\*NET 30.0 Database**.

| Attribute | Details |
|---|---|
| Dataset source | O*NET 30.0 |
| Training examples | 503 |
| Selected occupations | 24 |
| Career families | 6 |
| Learning approach | Supervised multiclass classification |
| Feature extraction | Character and word-level TF-IDF |
| Algorithm | Class-balanced Logistic Regression |
| Validation | Stratified five-fold cross-validation |
| Random seed | 42 |
| Training framework | Scikit-learn |
| Inference format | JSON model weights |

### Career families

The classifier predicts six broad occupational families.

- Data Engineering
- Data Science
- IT Infrastructure
- Information Security
- Software and Quality Assurance
- Web and Interface Design

### Machine Learning Pipeline

```mermaid
flowchart TD
    A["O*NET Occupational Dataset"] --> B["Occupation Selection"]
    B --> C["Text Cleaning and Deduplication"]
    C --> D["Career Family Labelling"]

    D --> E["503 Labelled Task Statements"]

    E --> F["Character TF-IDF"]
    E --> G["Word TF-IDF"]

    F --> H["Combined Feature Representation"]
    G --> H

    H --> I["Class-Balanced Logistic Regression"]
    I --> J["Stratified Five-Fold Evaluation"]

    J --> K["Final Model Training"]
    K --> L["Export JSON Model Weights"]

    L --> M["Lightweight Inference"]
    N["Resume Text"] --> M

    M --> O["Career Family Ranking"]
    P["Detected Skills"] --> Q["Role Recommendation"]
    O --> Q

    classDef data fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef feature fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef model fill:#D1FAE5,stroke:#059669,color:#064E3B
    classDef output fill:#FEF3C7,stroke:#D97706,color:#78350F

    class A,B,C,D,E data
    class F,G,H feature
    class I,J,K,L,M model
    class N,O,P,Q output
```

### Training methodology

1. Select relevant occupations from the O\*NET dataset.
2. Remove duplicate occupational task statements.
3. Map selected occupations into six career families.
4. Extract character n-grams of lengths three and four.
5. Extract word-level TF-IDF features.
6. Combine character and word feature representations.
7. Train a class-balanced Logistic Regression classifier.
8. Evaluate performance using stratified five-fold cross-validation.
9. Fit the final model on the complete training dataset.
10. Export model parameters for lightweight application inference.

### Model performance

| Model | Training examples | Accuracy | Macro F1 |
|---|---:|---:|---:|
| Version 3.0 — Character TF-IDF | 376 | 69.41% | 0.703 |
| Expanded dataset — Character baseline | 503 | 67.20% | 0.670 |
| **Version 3.1 — Combined TF-IDF** | **503** | **68.19%** | **0.684** |

On the expanded dataset, combining character and word-level features improved classification accuracy by **0.99 percentage points** over the character-only baseline.

The earlier 3.0 result uses a different dataset and should be interpreted separately.

> [!IMPORTANT]
> These results measure occupational task classification performance. They do not establish résumé analysis accuracy, candidate suitability or hiring probability.
>
> The reported metrics are development estimates obtained through cross-validation. Independent evaluation on real-world résumés remains future work.

### Training resources

- [Training dataset](ai-engine/data/tasks.csv)
- [Model training script](ai-engine/training/train.py)
- [Exported model](ai-engine/models/roles.json)
- [Evaluation metrics](ai-engine/models/evaluation.json)
- [Model methodology and limitations](docs/MODEL.md)

No private user résumés or conversations are used to train the included classifier.

---

## Scoring Methodology

NexSkill AI separates skill coverage, job alignment, document completeness and career recommendations.

### Skill coverage

Measures how many recognized target skills appear in the résumé.

$$
\text{Skill Coverage} =
\frac{\text{Matched Target Skills}}{\text{Total Target Skills}}
\times 100
$$

Target skills combine the selected role's requirements with recognized skills from the supplied job description.

### Job match

Measures the overlap between detected résumé skills and recognized job-description requirements.

$$
\text{Job Match} =
\frac{\text{Matched Job Skills}}{\text{Recognized Job Skills}}
\times 100
$$

### Résumé completeness

The application evaluates six equally weighted document signals.

| Document signal | Purpose |
|---|---|
| Contact information | Identifies an email address |
| Education | Checks for educational background |
| Technical skills | Checks for a skills section |
| Projects or experience | Checks for applied experience |
| Action verbs | Identifies action-oriented descriptions |
| Measurable outcomes | Detects numerical evidence |

### Career recommendations

Career recommendations combine two components.

| Component | Maximum contribution |
|---|---:|
| Role-specific skill coverage | 90 points |
| Predicted career-family ranking | 10 points |
| **Total** | **100 points** |

A role requires at least two detected skills to qualify for consideration.

These scores are designed to support learning and self-assessment. They should not be interpreted as an employer's ATS score or a hiring decision.

---

## Career Mentor

The career mentor uses a retrieval-based approach to provide guidance grounded in the currently selected report.

### Context sources

- Extracted résumé information.
- Detected technical skills.
- Project descriptions and achievements.
- Selected career role.
- Supplied job description.
- Identified skill gaps.
- Roadmap completion status.
- Recent conversation history.
- Previous interview attempts.

### Example interaction

**User**

> How can I demonstrate Docker experience in my full-stack project?

**Illustrative mentor guidance**

- Select an existing backend service from your project.
- Create a Dockerfile and install the required dependencies.
- Configure application ports and environment variables.
- Build and run the container locally.
- Test the application using a health endpoint.
- Document a failure scenario and explain how you resolved it.
- Update your résumé after completing and verifying the implementation.

The mentor combines retrieved evidence with structured guidance. It does not perform live employer research or depend on external generative AI services.

---

## Interview Evaluation

Interview answers are assessed against a structured six-criterion rubric.

| Evaluation criterion | Maximum score |
|---|---:|
| Question relevance | 25 |
| Concept evidence | 25 |
| Practical application | 20 |
| Failure handling and resolution | 15 |
| Verification and outcomes | 10 |
| Answer structure | 5 |
| **Total** | **100** |

### Example evaluation

**Question**

> How would you apply Docker to a Full Stack Developer project? Describe a failure case.

| Example response | Observed rubric score |
|---|---:|
| Generic project achievements with unrelated percentages | 0/100 |
| Docker implementation with a port-mapping failure, corrective action and health-check verification | 100/100 |

These examples were observed during guest-demo testing.

The evaluation checks for relevant concepts, implementation details, failure handling and supporting evidence.

A high rubric score indicates that the expected writing cues are present. Technical correctness, factual accuracy and individual experience still require independent verification.

---

## Project Structure

```text
NexSkill-AI/
│
├── .github/
│   └── workflows/
│       └── ci.yml                 # Automated build and testing
│
├── ai-engine/
│   ├── app.py                     # Flask application and API routes
│   ├── requirements.txt           # Local runtime dependencies
│   │
│   ├── data/
│   │   ├── tasks.csv              # Occupational training dataset
│   │   └── sample.txt             # Sample data
│   │
│   ├── models/
│   │   ├── roles.json             # Exported classifier
│   │   ├── evaluation.json        # Current evaluation results
│   │   └── v3-evaluation.json     # Previous evaluation results
│   │
│   ├── services/
│   │   ├── analysis.py            # Résumé analysis
│   │   ├── parser.py              # Text and section extraction
│   │   ├── catalog.py             # Skills and role definitions
│   │   ├── careers.py             # Career recommendations
│   │   ├── model.py               # Model inference
│   │   ├── mentor.py              # Contextual career guidance
│   │   ├── roadmap.py             # Learning plan generation
│   │   ├── interview.py           # Interview questions and evaluation
│   │   ├── google_login.py        # Firebase identity verification
│   │   ├── cloud.py               # PostgreSQL connectivity
│   │   ├── demo.py                # Guest workspace
│   │   ├── pdf.py                 # PDF report generation
│   │   └── pdf_worker.py          # Separate PDF processing worker
│   │
│   └── training/
│       ├── train.py               # Model training and export
│       └── requirements.txt       # Training dependencies
│
├── frontend/
│   ├── src/
│   │   ├── Home.jsx               # Landing page
│   │   ├── Access.jsx             # Authentication interface
│   │   ├── Studio.jsx             # Career studio components
│   │   ├── Workspace.jsx          # User workspace
│   │   ├── main.jsx               # Application entry point
│   │   ├── google.js              # Firebase integration
│   │   ├── guest.js               # Guest demo state
│   │   ├── landing.css            # Landing page styles
│   │   └── style.css              # Application styles
│   ├── package.json
│   └── vite.config.js
│
├── public/                        # Production frontend assets
│
├── docs/
│   ├── screenshots/               # Application screenshots
│   ├── DEPLOY.md                  # Deployment instructions
│   ├── GOOGLE.md                  # Google authentication setup
│   ├── MODEL.md                   # ML methodology and attribution
│   ├── schema.sql                 # PostgreSQL schema
│   └── sample-resume.pdf          # Fictional sample résumé
│
├── tests/
│   ├── test_app.py                # Application tests
│   └── hosted_check.py            # PostgreSQL integration checks
│
├── tools/
│   └── check_git.py               # Credential and file-pattern checks
│
├── app.py                         # Vercel application entry point
├── requirements.txt               # Hosted runtime dependencies
├── firebase.web.example.json      # Firebase configuration template
├── Start-NexSkill.cmd             # Windows launcher
├── .gitignore
├── .vercelignore
└── README.md
```

---

## Getting Started

### Prerequisites

| Requirement | Recommended version | Required for |
|---|---|---|
| Python | 3.12 | Running the application |
| Git | Recent stable release | Cloning the repository |
| Node.js | 22 | Frontend development and rebuilding |
| npm | Bundled with Node.js | Frontend dependency management |
| Firebase | Optional locally | Google authentication |
| PostgreSQL | Hosted mode | Production persistence |

The repository includes prebuilt frontend assets and a trained model. Node.js and model retraining are unnecessary for a standard local launch.

### 1. Clone the repository

```bash
git clone https://github.com/hansagusaiwal/NexSkill-AI.git
cd NexSkill-AI
```

### 2. Run on Windows

Open PowerShell in the project root.

```powershell
.\Start-NexSkill.cmd
```

The launcher automatically:

- Creates a Python virtual environment.
- Installs required runtime dependencies.
- Starts the local application server.

Open the application in your browser.

**http://localhost:5050**

The first installation requires an internet connection.

### 3. Manual installation on Windows

```powershell
py -3.12 -m venv .venv

.\.venv\Scripts\python.exe -m pip install -r ai-engine\requirements.txt

.\.venv\Scripts\python.exe ai-engine\app.py
```

### 4. Manual installation on macOS or Linux

```bash
python3 -m venv .venv

source .venv/bin/activate

python -m pip install -r ai-engine/requirements.txt

python ai-engine/app.py
```

Open [http://localhost:5050](http://localhost:5050).

### 5. Try a sample analysis

1. Open the application.
2. Create a local account or select Explore demo.
3. For a new signed-in analysis, upload the [sample résumé](docs/sample-resume.pdf).
4. Select a target role.
5. Optionally provide a job description.
6. Generate the analysis.
7. Explore the dashboard, roadmap, mentor and interview practice.

### Port conflicts

If port 5050 is already occupied, use an alternative port.

```powershell
$env:PORT = "5051"
.\.venv\Scripts\python.exe ai-engine\app.py
```

Open http://localhost:5051.

---

## Frontend Development

The frontend is built using React and Vite.

Keep the Python backend running on port 5050 and open a second terminal.

```bash
cd frontend
npm ci
npm run dev
```

Open the development URL displayed by Vite.

### Production build

```bash
cd frontend
npm ci
npm run build
```

The production build generates optimized frontend assets inside the root `public/` directory.

Commit the regenerated assets alongside frontend source changes before deploying.

---

## Authentication and Database

NexSkill AI supports separate local and hosted operating modes.

| Feature | Local mode | Hosted mode |
|---|---|---|
| Application server | Waitress and Flask | Vercel and Flask |
| Database | SQLite | Neon PostgreSQL |
| Email and password | Local authentication | Firebase Authentication |
| Google sign-in | Optional | Configurable |
| Email verification | Unavailable | Supported |
| Password reset email | Unavailable | Supported |
| Guest demo | Supported | Supported |
| Offline core analysis | Supported after installation | Requires internet access |

### Firebase configuration

Hosted authentication supports:

- Google sign-in.
- Email and password registration.
- Email ownership verification.
- Password recovery.
- Identity token verification.

Refer to the [Google authentication setup guide](docs/GOOGLE.md) for optional local Google authentication.

### Database initialization

For a new hosted PostgreSQL database, initialize the schema using:

[PostgreSQL schema](docs/schema.sql)

Existing deployments should follow the [upgrade instructions](docs/DEPLOY.md) before making database changes.

### Production environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXSKILL_SECRET` | Application session-signing secret |
| `FIREBASE_WEB_JSON` | Firebase Web SDK configuration |
| `NEXSKILL_PUBLIC_LOGIN` | Enables public account registration when set to `1` |
| `ALLOWED_EMAILS` | Approved Google accounts for restricted mode |

> [!WARNING]
> Never commit database credentials, session secrets, private keys, Firebase service account files or personal résumé data to the repository.
>
> Configure production secrets through the hosting provider's environment variable settings.

---

## Testing and Quality Assurance

NexSkill AI includes automated tests covering application behaviour, analysis logic, account handling and hosted database integration.

### Application test coverage

| Module | Tested functionality |
|---|---|
| Résumé parsing | File handling, aliases and invalid input |
| Document analysis | Skill detection and scoring |
| Machine learning | Model inference |
| Career mentor | Personalization, follow-up questions and answer review |
| Interview evaluation | Question relevance and feedback |
| Learning roadmap | Task completion and checkpoints |
| Authentication | Account handling and authentication conditions |
| Privacy | User-specific data access |
| Guest demo | Temporary workspace functionality |
| PDF reports | Report generation |
| Frontend assets | Application asset availability |
| Account management | Report and account deletion |

### Run automated tests

**Windows**

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

**macOS and Linux**

```bash
python -m unittest discover -s tests -v
```

The 3.1 application test suite contains 23 tests.

### Repository checks

After staging changes, run:

```bash
python tools/check_git.py
```

The script checks the Git index for common credential patterns and blocked file types.

It complements manual review and repository secret scanning.

### Continuous integration

[![NexSkill Checks](https://github.com/hansagusaiwal/NexSkill-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/hansagusaiwal/NexSkill-AI/actions/workflows/ci.yml)

GitHub Actions runs automated checks on pushes and pull requests.

The workflow includes:

- Python dependency installation.
- Repository credential-pattern checks.
- Frontend dependency installation.
- Production frontend build.
- Application test execution.
- Disposable PostgreSQL integration testing.
- Hosted authentication checks using simulated Firebase identities.

Real email delivery and external authentication integrations require separate deployment verification.

[View CI workflow](.github/workflows/ci.yml)

---

## Deployment

The production application is deployed using Vercel, Neon PostgreSQL and Firebase Authentication.

| Service | Responsibility |
|---|---|
| Vercel | Application hosting and Flask runtime |
| Neon | Managed PostgreSQL persistence |
| Firebase | User authentication and email verification |
| GitHub | Source control and automated checks |
| GitHub Actions | Continuous integration |

### Deployment workflow

```mermaid
flowchart LR
    A["Feature Branch"] --> B["GitHub Pull Request"]
    B --> C["Automated Checks"]
    C --> D["Merge to Main"]
    D --> E["Vercel Production"]

    E --> F[("Neon PostgreSQL")]
    E --> G["Firebase Authentication"]

    classDef source fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef test fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef production fill:#D1FAE5,stroke:#059669,color:#064E3B

    class A,B,D source
    class C test
    class E,F,G production
```

### Production endpoints

| Endpoint | Purpose |
|---|---|
| [Live application](https://nex-skill-ai.vercel.app/) | Public application |
| [Health endpoint](https://nex-skill-ai.vercel.app/api/health) | Application health status |

For complete production configuration, environment variables, database setup and upgrade instructions, refer to the [Deployment Guide](docs/DEPLOY.md).

---

## Retraining the Machine Learning Model

The included classifier is already trained and ready for inference.

Model retraining is optional and uses a separate Python environment.

### Windows PowerShell

```powershell
cd ai-engine

py -3.12 -m venv .train

.\.train\Scripts\python.exe -m pip install -r training\requirements.txt

.\.train\Scripts\python.exe training\train.py
```

### macOS and Linux

```bash
cd ai-engine

python3 -m venv .train

source .train/bin/activate

python -m pip install -r training/requirements.txt

python training/train.py
```

The training script performs feature extraction, model evaluation and final parameter export.

Generated files include:

- `models/roles.json`
- `models/evaluation.json`

Restart the application to load updated model weights.

See the [model documentation](docs/MODEL.md) for dataset preparation, feature configuration and evaluation details.

---

## Security and Privacy

The application includes several measures to support responsible handling of user information.

- Firebase identity verification for hosted accounts.
- User-specific access to saved analysis reports.
- Hashed passwords for local accounts.
- Separate local and production storage.
- File size and PDF page limits.
- Separate PDF extraction worker with resource limits.
- Hosted request rate limiting.
- Temporary guest workspaces.
- Report and account deletion controls.
- Environment-based production configuration.
- Automated repository checks for common credential patterns.

### Upload requirements

| Requirement | Supported value |
|---|---|
| File formats | Text-based PDF and UTF-8 TXT |
| Maximum file size | 4 MB |
| Maximum PDF length | 12 pages |
| Direct text input | Supported |
| Password-protected PDF | Unsupported |
| Scanned image-only PDF | Requires text extraction before upload |

### Data handling

Hosted accounts store extracted résumé content, analysis reports, chat history, learning progress and interview practice information.

Users can delete reports from their history or remove their account through Settings. Hosting provider backups may retain copies according to their retention policies.

Guest demonstrations use fictional data and do not create permanent user workspaces.

For evaluation purposes, use the included sample résumé or anonymised information.

---

## Current Limitations

NexSkill AI is an educational and career preparation application. Its recommendations are decision-support tools.

- Skill extraction depends on recognized terminology, aliases and text patterns.
- A missing skill mention does not necessarily indicate a lack of proficiency.
- The classifier is trained on occupational task descriptions.
- Model performance on independent real-world résumé datasets remains unmeasured.
- The mentor uses contextual retrieval and structured response templates.
- Interview evaluation cannot independently verify every technical claim.
- Image-only résumés require external OCR.
- Company-specific guidance depends on information supplied by the user.
- Learning progress relies partly on self-reported completion.
- The application does not predict recruitment outcomes.

---

## Future Improvements

### Machine Learning and NLP

- [ ] Expand the occupational training dataset.
- [ ] Evaluate classification performance on independent anonymised résumés.
- [ ] Compare Logistic Regression with alternative classifiers.
- [ ] Introduce semantic skill matching using sentence embeddings.
- [ ] Add confusion matrices and interactive evaluation visualizations.

### Career Development

- [ ] Adaptive learning plans based on assessment performance.
- [ ] Project recommendations based on demonstrated skill gaps.
- [ ] GitHub portfolio integration.
- [ ] Personalized coding assessments.
- [ ] Voice-based mock interview practice.

### Platform Engineering

- [ ] OCR support for scanned résumés.
- [ ] Extended browser-based automated testing.
- [ ] Accessibility improvements and auditing.
- [ ] Additional monitoring and performance analysis.
- [ ] Expanded data retention and export controls.

---

## Documentation

| Resource | Description |
|---|---|
| [Deployment Guide](docs/DEPLOY.md) | Production setup and upgrade instructions |
| [Model Documentation](docs/MODEL.md) | Dataset, training process, metrics and limitations |
| [Google Authentication](docs/GOOGLE.md) | Optional local Firebase configuration |
| [Database Schema](docs/schema.sql) | PostgreSQL database initialization |
| [Sample Résumé](docs/sample-resume.pdf) | Fictional résumé for testing |
| [Training Dataset](ai-engine/data/tasks.csv) | Selected occupational task statements |
| [Model Evaluation](ai-engine/models/evaluation.json) | Detailed classification metrics |
| [Automated Tests](tests/test_app.py) | Application test suite |
| [CI Workflow](.github/workflows/ci.yml) | GitHub Actions configuration |

---

## Dataset Attribution

This project includes information derived from the **O\*NET 30.0 Database** by the U.S. Department of Labor, Employment and Training Administration.

The dataset is used under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/).

The selected occupational task statements have been filtered, deduplicated and grouped into custom career families for educational machine learning purposes.

O\*NET® is a trademark of USDOL/ETA. USDOL/ETA has not approved, endorsed or tested these modifications.

- [Original O*NET Database](https://www.onetcenter.org/database.html)
- [Database Licensing Information](https://www.onetcenter.org/license_db.html)
- [Detailed Attribution and Modifications](docs/MODEL.md)

---

## Author

<div align="center">

### Hansa Gusaiwal

**Full-Stack Development · Machine Learning · Software Engineering**

[![GitHub](https://img.shields.io/badge/GitHub-hansagusaiwal-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hansagusaiwal)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hansa_Gusaiwal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hansa-gusaiwal/)
[![NexSkill AI](https://img.shields.io/badge/NexSkill_AI-Explore_Demo-00875A?style=for-the-badge&logo=vercel&logoColor=white)](https://nex-skill-ai.vercel.app/)

---

**NexSkill AI · From résumé to roadmap.**

Helping students turn existing experience into a practical career development plan.

</div>
