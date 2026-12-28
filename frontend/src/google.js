import { initializeApp, getApps } from "firebase/app";
import {
  initializeAuth,
  inMemoryPersistence,
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
let auth;
function setup(cfg) {
  if (!cfg) throw Error("Google login is not configured. See docs/GOOGLE.md.");
  if (!auth)
    auth = initializeAuth(getApps()[0] || initializeApp(cfg), {
      persistence: inMemoryPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  return auth;
}
function explain(e) {
  const messages = {
    "auth/unauthorized-domain":
      "Add this hostname to Firebase authorized domains.",
    "auth/popup-closed-by-user": "Sign-in cancelled.",
    "auth/popup-blocked": "Allow pop-ups and try again.",
    "auth/operation-not-allowed":
      "Enable this sign-in provider in Firebase Authentication.",
    "auth/network-request-failed":
      "Unable to reach Firebase. Check your connection.",
    "auth/email-already-in-use": "Try signing in or resetting your password.",
    "auth/too-many-requests":
      "Too many attempts. Wait a few minutes and try again.",
    "auth/invalid-email": "Check your email address.",
    "auth/invalid-credential":
      "Check your credentials. For an old 3.0 account, use Create account once with the same email.",
    "auth/weak-password":
      "Choose a longer password with a mix of letters and numbers.",
    "auth/invalid-continue-uri": "Check your Firebase authorized domains.",
  };
  return Error(
    messages[e.code] ||
      "Authentication failed. Please try again. " + (e.code || ""),
  );
}
export async function googleToken(cfg) {
  const client = setup(cfg),
    provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    const { user } = await signInWithPopup(client, provider);
    return await user.getIdToken(true);
  } catch (e) {
    throw explain(e);
  } finally {
    await signOut(client);
  }
}
export async function passwordAction(cfg, mode, email, password, name) {
  const client = setup(cfg),
    settings = { url: window.location.origin + "/#signin" };
  try {
    if (mode === "reset") {
      try {
        await sendPasswordResetEmail(client, email, settings);
      } catch (e) {
        if (e.code !== "auth/user-not-found") throw e;
      }
      return {
        notice:
          "If a password account exists, check your inbox and spam folder for a reset link.",
      };
    }
    const { user } =
      mode === "register"
        ? await createUserWithEmailAndPassword(client, email, password)
        : await signInWithEmailAndPassword(client, email, password);
    if (mode === "register" && name)
      await updateProfile(user, { displayName: name });
    if (!user.emailVerified) {
      if (mode === "register" || mode === "resend")
        await sendEmailVerification(user, settings);
      return {
        verify: true,
        notice:
          mode === "login"
            ? "Verify your email before signing in. You can request another email below."
            : "Check your inbox or spam folder. Open the verification link, then return here and sign in.",
      };
    }
    return { token: await user.getIdToken(true) };
  } catch (e) {
    throw explain(e);
  } finally {
    await signOut(client);
  }
}
