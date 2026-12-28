# Deploy NexSkill 3.1 on Vercel

## 1. Prepare the existing project

Back up your Neon database and record the working deployment before upgrading. Keep your existing Neon database, Firebase project and stable signing secret. For a working 3.0 deployment there is no schema migration. For a fresh database only, run docs/schema.sql in Neon's SQL Editor and copy the pooled TLS connection string. The application role needs permission to create the rate limit table on first use.

In [Firebase](https://console.firebase.google.com/) open Authentication → Sign-in method. Enable Email/Password (the first switch), save, and keep Google enabled. Passwordless email links are unnecessary. Under Settings → Authorized domains add nex-skill-ai.vercel.app without https:// or a path. Under Templates review Email address verification and Password reset. Test delivery to your own inbox.

Use a Firebase project dedicated to NexSkill. Hosted account deletion removes the Firebase user from that project, which would affect other apps sharing its user pool. It also removes the Neon workspace. It does not delete the Google account.

## 2. Check Vercel

In your existing project, keep Flask, the repository root and default build settings. The ZIP includes the built interface. Verify these Production environment variables privately.

| Name | Value |
| --- | --- |
| NEXSKILL_PUBLIC_LOGIN | 1 enables public registration and login. 0 limits private workspaces to invited Google users. The fictional demo stays available. |
| NEXSKILL_SECRET | Keep the existing strong secret. For a fresh install generate one with the command below. |
| DATABASE_URL | Existing pooled Neon URL with TLS parameters |
| FIREBASE_WEB_JSON | Single JSON object containing apiKey, authDomain, projectId and appId from your Firebase Web app. Keep Firebase's original authDomain. Never supply a service account. |
| ALLOWED_EMAILS | Keep the comma-separated invitation list for restricted mode. Ignored in public mode. |

Fresh signing secret only, copied to your clipboard

```powershell
py -c "import secrets; print(secrets.token_hex(32))" | Set-Clipboard
```

Keep the secret and database URL sensitive. Clear the clipboard after pasting. Firebase web configuration is shared with the browser. Keep privileged keys out of client code. Use separate staging resources for previews. An unconfigured preview may return 503. Never expose production secrets to untrusted pull requests.

## 3. Upgrade the clone in VS Code PowerShell

Save NexSkill-AI-3.1.zip to Downloads. The archive has project files directly at its root. Stop the local server. Start with a clean clone and check the remote. If you have edits, preserve them separately before proceeding.

```powershell
Set-Location "$env:USERPROFILE\Projects\NexSkill-Release"
git status --short
git remote -v
```

Continue only with a clean working tree. This package targets main at f845a1a. Review any newer commits before overwriting files.

```powershell
git switch main
git pull --ff-only origin main
git log -1 --oneline
git switch -c release/nexskill-3-1
Expand-Archive -LiteralPath "$env:USERPROFILE\Downloads\NexSkill-AI-3.1.zip" -DestinationPath . -Force
git rm --ignore-unmatch -- public/assets/index-BaTZ6mUS.js public/assets/index-CeyDLQNo.css
if (!(Test-Path .\.venv\Scripts\python.exe)) { py -3.12 -m venv .venv }
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
git add -A
.\.venv\Scripts\python.exe tools/check_git.py
git diff --cached --stat
```

Check that public/index.html, its new assets, .github/workflows/ci.yml and the ignore files are included. Review the staged files. Stop on test failures or unexpected files. The credential scan checks common patterns in the index only. Review GitHub alerts and revoke any previously leaked key. Never commit personal résumés, credentials or local databases.

```powershell
git commit -m "Release NexSkill 3.1 with guest demo and verified accounts"
git push -u origin release/nexskill-3-1
```

Open a pull request into main, review the diff and wait for NexSkill checks. Merge when ready. With the Git integration enabled Vercel deploys main automatically. Check the production commit in Deployments. After changing environment variables, deploy again.

## 4. Test production

1. Visit https://nex-skill-ai.vercel.app/api/health and confirm ok and hosted. This alone does not test authentication, email or database writes.
2. In a private window choose Explore demo. Complete a task, ask the mentor a question and review an interview answer. Exit and reopen. Progress should reset.
3. Create an account using an inbox you control. Check that access is blocked before verification. Verify by email, sign in and upload docs/sample-resume.pdf. Test the PDF export. Check function logs privately if parsing fails.
4. Sign out, request Forgot password, open the newest email, set a new password and sign in. Check the saved report. Existing hosted sessions can stay active for up to an hour.
5. Check Google sign-in with a different account. Confirm that the first user's reports are absent. Sign back in as the first user and verify that progress persisted. Delete only disposable test data.
6. Monitor usage and adjust rate limits for shared networks. The PDF worker has resource limits but is not a full security sandbox. Review privacy text, contact details, hosting policies and backups before collecting real résumés.

## Existing accounts

- Google users should continue with Google. Expect to sign in again after the upgrade.
- Existing 3.0 hosted password users should select Create account once with their existing email, choose a Firebase password, verify the email and sign in. When prompted, enter the original 3.0 password to reconnect the saved workspace. If a Firebase account already exists, sign in with its original provider.
- Firebase reset can reset the Firebase password only. It cannot recover an unlinked 3.0 workspace without its original password. Keep that password until linking succeeds. Avoid making a second workspace under a different address.
- Local SQLite accounts stay local. Local password login does not send email.

If the new deployment fails, pause sign-ups and check Vercel logs. Reverting code does not undo database or Firebase account changes. Preserve new data and resolve account compatibility before reverting.
