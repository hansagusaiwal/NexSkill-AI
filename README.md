# NexSkill AI

**Turn a résumé and a job posting into a study plan you can practise.**

[Live app](https://nex-skill-ai.vercel.app/) · [Model and results](docs/MODEL.md) · [Deployment](docs/DEPLOY.md) · [Sample résumé](docs/sample-resume.pdf)

![NexSkill career studio landing page](docs/screenshots/home.png)

## Try it in a minute

Choose **Explore demo** to use a fictional résumé without signing in. Mark a roadmap task complete, ask the mentor which project is strongest, then practise an interview answer. Demo progress is temporary. Create an account to save your own work.

| Analyse | Plan |
| --- | --- |
| ![Résumé report](docs/screenshots/overview.png) | ![Study roadmap](docs/screenshots/roadmap.png) |
| **Ask the mentor** | **Practise** |
| ![Mentor](docs/screenshots/mentor.png) | ![Interview feedback](docs/screenshots/practice.png) |

## How it works

- **Résumé analysis** extracts text from a PDF or TXT file, identifies skills, and compares them with the target role and job description.
- **Career suggestions** combine skill coverage with a six-family classifier. Version 3.1 uses 503 O*NET tasks from 24 occupations. Five-fold development accuracy was 68.19% on task classification. The score does not predict hiring outcomes.
- **Mentoring and practice** use report evidence, recent context and structured feedback rules. No paid language model or Gemini key is required. Review technical claims yourself.
- **Progress** includes task tracking, saved conversations, interview answers, history and PDF exports for signed-in users.

## Architecture

React and Vite build the interface into public/. Flask serves the API. Training uses scikit-learn and exports lightweight JSON weights for inference. The local app uses SQLite. Vercel uses Neon PostgreSQL and Firebase Authentication with verified email, password reset and Google sign-in.

## Run locally on Windows

Install Python 3.12. Open the project root in VS Code PowerShell.

```powershell
.\Start-NexSkill.cmd
```

Let the first installation finish. Open [localhost:5050](http://localhost:5050). Local email accounts work offline after installation. [Google sign-in](docs/GOOGLE.md) is optional. Verification and reset emails are hosted features. Local history stays on your machine.

### Test and rebuild

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

The built interface is included. After editing the frontend, use Node.js 22 and commit the regenerated public/ files.

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run build
Set-Location ..
```

CI also checks the Git index and tests hosted account flows on disposable PostgreSQL with simulated Firebase identities.

## Data and privacy

Use the fictional sample for demonstrations. Hosted reports include extracted résumé text. Delete a report from History or delete your account in Settings. Provider backups may retain copies. Keep credentials, personal documents and databases out of Git. See the [upgrade and launch checklist](docs/DEPLOY.md) before enabling public registration.

O*NET 30.0 data is used under CC BY 4.0. See [attribution and modifications](docs/MODEL.md).

**Built by Hansa Gusaiwal** · [GitHub](https://github.com/hansagusaiwal) · [LinkedIn](https://www.linkedin.com/in/hansa-gusaiwal/)
