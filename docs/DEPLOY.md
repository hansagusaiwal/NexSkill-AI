# Vercel login modes

The default deployment instructions below cover invitation-only mode. For public sign-up set NEXSKILL_PUBLIC_LOGIN to 1 in Vercel Production and redeploy. This enables email/password and verified Google sign-in for everyone, overrides ALLOWED_EMAILS, and keeps the same Neon database. Set it to 0 and redeploy to require invited Google accounts again. Keep the private allowlist configured for this fallback.

Google users should continue with Google. Existing password users can link Google in Settings after signing in. Password accounts use hashed passwords in Neon. Email ownership verification and password resets are not included. Use sample data. Local SQLite history stays local.

Public mode creates public.nexskill_login_limits on the first authentication attempt using the existing Neon role, which needs CREATE permission. Authentication is limited to 20 attempts per IP per five minutes. Test new registration, logout, password sign-in and Google. Before sharing broadly, add upload quotas, isolated PDF processing and a privacy policy.

# Private portfolio demo on Vercel

The hosted copy accepts only the Google addresses you invite. Local mode retains email/password and optional Google sign-in. Local workspaces and the hosted database are independent. Never upload your SQLite database. Use fictional data for demos. Hosting providers process uploads and store extracted text, account details, reports, chats and practice answers. Deleting a report removes its activity in the app. Account details remain. Provider backups can retain data.

## Before pushing

1. Stop the local server. Keep the working folder and .nexskill folder separate from the clean clone. Revoke any previously exposed API key at its provider. Review GitHub security alerts and the history of webapp/ai-engine/.env.example. A new commit cannot erase earlier versions. Do not switch visibility to public before review.
2. Start a fresh clone of your existing repository. Check the remote and create a branch. Remove only the obsolete webapp and root npm files in the fresh branch. Preserve project licensing and review existing workflows. Copy this package including both ignore files into the root.
3. Stage the release paths and run `py tools/check_git.py` from the Git root. It checks indexed files for common patterns, not old commits or every possible secret. Inspect the staged file list and changes in VS Code. Never paste secrets in issues, commit messages or screenshots. Commit, push your branch and review a pull request before merging.
4. For future UI edits run npm.cmd ci and npm.cmd run build from frontend. Commit the resulting public/ changes. Keep secrets out of public/, the React source and VITE_ variables.

## Hosted database

Create a dedicated free project at https://console.neon.tech . Use the SQL Editor on the production branch and run docs/schema.sql. In Connect, turn on pooling and copy the full Postgres URL with TLS options. Never commit it. There is no need to migrate your local history.

## Production variables

Import the repository at https://vercel.com/new under a personal Hobby account. Select Flask, root directory ./ and main as production. Keep default build, install and output settings. No Node build is needed. Add the following to Production only in Project Settings > Environment Variables. If the initial import deploys before configuration, the API returns 503 until configured and redeployed.

- DATABASE_URL holds the pooled Neon URL including its TLS settings. Mark sensitive.
- NEXSKILL_SECRET holds a random stable key. In PowerShell run `py -c "import secrets; print(secrets.token_hex(32))" | Set-Clipboard` then paste directly into Vercel. Mark sensitive. Use a different value for every database or environment. Changing it invalidates existing sessions.
- ALLOWED_EMAILS holds your Google account email. Separate multiple trusted addresses with commas. Changes require redeployment. Removing access does not delete records.
- FIREBASE_WEB_JSON holds the four web fields in firebase.web.example.json as a single JSON object. From the original local project run `Get-Content -Raw .\\firebase.web.json | ConvertFrom-Json | Select-Object apiKey,authDomain,projectId,appId | ConvertTo-Json -Compress | Set-Clipboard`. Never paste an Admin SDK file. The app returns these public web values to the browser for sign-in. Clear the clipboard and its history after setup.

Deploy or redeploy Production. Add the stable production hostname, without the scheme or paths, under Firebase Authentication > Settings > Authorized domains. Keep localhost for local testing. Keep the Firebase authDomain unchanged. Use separate staging resources for previews. Do not expose production secrets to pull requests.

## Test

Open /api/health on your production URL. Expect status ok and engine hosted. A 503 indicates incomplete settings. For a 500 check Neon schema, TLS connection and the Vercel function logs privately. Sign in with an invited Google account, save Settings and use Try sample. Save a task, log out and check the history is hidden. Sign in again after a redeploy and confirm progress remains. Test an uninvited address and expect a rejection. Delete the sample report.

This is a restricted personal demo. Keep uploads under 4 MB. Before opening it to the public implement rate limits, quotas, isolated PDF processing, account deletion, retention controls and a privacy review. Monitor both providers' usage. Free plans have quotas and can change.
