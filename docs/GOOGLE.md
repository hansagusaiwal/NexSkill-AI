# Local Google sign-in for NexSkill 3.1

This optional integration uses Firebase Authentication and an internet connection. Résumé analysis and local password login still work offline after installation. Your local database stays in the same location as 2.0. Use one copy of the server at a time and back up your existing database before upgrading.

## Configure once

1. At https://console.firebase.google.com create a project or select your own. Open Project settings → General → Your apps and register a Web app (</>). Firebase Hosting and Firestore are unnecessary.
2. Open Build → Authentication → Get started if needed → Sign-in method. Enable Google, choose a support email and save.
3. In Authentication → Settings → Authorized domains, add localhost for local development if absent. Use localhost in your browser throughout. For deployment add only your trusted deployed hostname.
4. In the extracted folder beside Start-NexSkill.cmd run the following in VS Code PowerShell.

```powershell
Copy-Item .\firebase.web.example.json .\firebase.web.json
```

5. In Project settings → General → Your apps → SDK setup and configuration → Config, copy just the four values into firebase.web.json. Keep double quotes around keys and values. Use your project's default authDomain ending in .firebaseapp.com. No JavaScript, comments or trailing commas. The app serves these four web settings to the browser. Never put Admin SDK credentials, private keys, OAuth client secrets or service account files here. The config file is ignored by Git.
6. Launch with `.\Start-NexSkill.cmd`. Open http://localhost:5050 and refresh. No frontend rebuild required.

## Existing account

Sign in by password first. Open Settings → Link Google account. Choose the same Google email. Check for “Google account linked”. Sign out and use Sign in with Google. Reopen History to confirm the existing reports are present. Emails must match exactly apart from case. If your local account uses a made-up email, keep that password login. A different Google account starts an independent workspace. Automatic merging is disabled.

## New account

Choose Sign in with Google. The first sign-in creates a local workspace. Choose your career goal and daily study time in Settings and save. Google-only accounts have no local password. Use Google again to sign in. The popup uses in-memory Firebase authentication. Flask verifies the Firebase token with Google's public certificates, binds the Firebase project and UID to a local user and starts a local session. The browser signs out of Firebase after token exchange. Sign out ends the NexSkill session. It does not log the entire browser out of Google. Existing app sessions expire on server restart. Firebase revocation is not checked continuously.

## Check privacy and troubleshoot

Sign out, reload, and verify no history appears before login. Sign in as a different user and verify their separate history. Reports do not sync to other computers. Only the identity flow uses Firebase. No résumé, chat or progress data is uploaded to Firebase by this integration.

If setup stays pending check the JSON filename, values and domain. For auth/unauthorized-domain check the hostname. For popup errors allow pop-ups for localhost. If verification fails check internet connectivity, system clock and matching Firebase project settings. Use the password option for existing local accounts if Firebase is unavailable. This build is for local testing. See DEPLOY.md before hosting.

References: https://firebase.google.com/docs/auth/web/google-signin and https://firebase.google.com/docs/auth/admin/verify-id-tokens
