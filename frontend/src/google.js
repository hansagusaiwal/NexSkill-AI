import { initializeApp, getApps } from "firebase/app";
import {
  initializeAuth,
  inMemoryPersistence,
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

let auth;
export async function googleToken(config) {
  if (!config)
    throw Error(
      "Google setup required. See docs/GOOGLE.md in the extracted project.",
    );
  if (!auth) {
    const app = getApps()[0] || initializeApp(config);
    auth = initializeAuth(app, {
      persistence: inMemoryPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    const result = await signInWithPopup(auth, provider);
    return await result.user.getIdToken();
  } catch (e) {
    const messages = {
      "auth/unauthorized-domain":
        "Add this hostname in Firebase Authentication → Settings → Authorized domains.",
      "auth/popup-closed-by-user": "Google sign-in cancelled.",
      "auth/popup-blocked": "Allow pop-ups for this site and retry.",
      "auth/operation-not-allowed":
        "Enable the Google provider in Firebase Authentication.",
    };
    throw Error(
      messages[e.code] ||
        "Google sign-in failed. Check internet and Firebase settings. " +
          (e.code || ""),
    );
  } finally {
    await signOut(auth);
  }
}
