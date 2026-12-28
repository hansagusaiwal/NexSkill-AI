import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Mail,
  Trash2,
  ShieldCheck,
} from "lucide-react";
import { googleToken, passwordAction } from "./google";
function Password({ name = "password", label = "Password", fresh = false }) {
  const [visible, set] = useState(false);
  return (
    <div className="secret">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={visible ? "text" : "password"}
        name={name}
        required
        autoComplete={fresh ? "new-password" : "current-password"}
        minLength={fresh ? 8 : 1}
        maxLength={200}
        placeholder={fresh ? "At least 8 characters" : "Your password"}
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        onClick={() => set(!visible)}
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
function GoogleMark() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.99.66-2.24 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0012 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 010-4.2V7.06H2.15a11 11 0 000 9.88Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.37c1.62 0 3.07.56 4.21 1.65l3.15-3.15A10.55 10.55 0 0012 1a11 11 0 00-9.85 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"
      />
    </svg>
  );
}
export function Access({
  data,
  mode,
  nav,
  run,
  api,
  load,
  go,
  Brand,
  ProfileFields,
}) {
  const [email, setEmail] = useState(""),
    [note, tell] = useState(""),
    [verify, requireVerify] = useState(false),
    [legacy, setLegacy] = useState(null);
  const register = mode === "register",
    reset = mode === "reset",
    invited = data.inviteOnly;
  function change(page) {
    setLegacy(null);
    tell("");
    requireVerify(false);
    nav(page);
  }
  async function accept(method, token, old = "") {
    const form = new FormData();
    form.set("token", token);
    if (old) form.set("legacy", old);
    const out = await api(method, form);
    if (out.legacyRequired) {
      setLegacy({ method, token });
      tell(
        old ? "That original password did not match. Try your NexSkill 3.0 password." : "Enter the original NexSkill 3.0 password to reconnect your saved workspace.",
      );
      return;
    }
    await finish(out);
  }
  async function finish(out) {
    localStorage.setItem("nexskill-auth", Date.now().toString());
    await load(out);
    if (!out.history.length && data.hosted) go("Settings");
  }
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      resend = e.nativeEvent.submitter?.value === "resend";
    run(async () => {
      if (legacy) return accept(legacy.method, legacy.token, f.get("legacy"));
      if (!data.hosted) return finish(await api(mode, f));
      const result = await passwordAction(
        data.firebase,
        resend ? "resend" : mode,
        email.trim(),
        f.get("password"),
        f.get("name")?.trim(),
      );
      if (result.token) return accept("email", result.token);
      if (register) nav("login");
      tell(result.notice);
      requireVerify(!!result.verify);
    });
  }
  return (
    <main className="welcome">
      <section className="hero">
        <button onClick={() => nav("home")}>
          <Brand />
        </button>
        <div>
          <span className="eyebrow">Career studio / 3.1</span>
          <h1>
            From résumé
            <br />
            to <em>roadmap.</em>
          </h1>
          <p>
            See which skills your projects already demonstrate and choose what
            to build next.
          </p>
        </div>
        <small>
          <ShieldCheck size={18} />
          {data.hosted
            ? "Your reports are private to your account."
            : "Your workspace stays on this device."}
        </small>
      </section>
      <section className="access">
        <form className="panel" onSubmit={submit}>
          <button type="button" className="link" onClick={() => change("home")}>
            <ArrowLeft size={16} /> Back to home
          </button>
          {!legacy && !reset && !invited && (
            <div className="switch">
              {["register", "login"].map((v) => (
                <button
                  type="button"
                  key={v}
                  onClick={() => change(v)}
                  className={v === mode ? "selected" : ""}
                >
                  {v === "register" ? "Create account" : "Sign in"}
                </button>
              ))}
            </div>
          )}
          <h2>
            {legacy
              ? "Reconnect your workspace"
              : reset
                ? "Reset your password"
                : invited
                  ? "Invited accounts only"
                  : register
                    ? "Create your workspace"
                    : "Welcome back"}
          </h2>
          {note && (
            <p className="notice" role="status">
              {note}
            </p>
          )}
          {legacy ? (
            <>
              <Password name="legacy" label="Previous 3.0 password" />
              <button className="primary wide">Reconnect</button>
              <button type="button" onClick={() => change("login")}>
                Cancel
              </button>
            </>
          ) : (
            <>
              {data.firebase && !reset && (
                <button
                  type="button"
                  className="outline wide google"
                  onClick={() =>
                    run(async () =>
                      accept("google", await googleToken(data.firebase)),
                    )
                  }
                >
                  <GoogleMark />
                  Sign in with Google
                </button>
              )}
              {!invited && (
                <>
                  {reset ? (
                    <p>
                      Enter the address you used for email sign-in. Google users
                      can continue using Google.
                    </p>
                  ) : (
                    data.firebase && <p>Or use your email and password</p>
                  )}
                  {register &&
                    (data.hosted ? (
                      <label>
                        Your name
                        <input
                          required
                          name="name"
                          autoComplete="name"
                          maxLength={50}
                          placeholder="Your name"
                        />
                      </label>
                    ) : (
                      <ProfileFields data={data} />
                    ))}
                  <label>
                    Email
                    <input
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      type="email"
                      maxLength={180}
                      autoComplete="username"
                      placeholder="you@example.com"
                    />
                  </label>
                  {!reset && <Password fresh={register} />}
                  {data.hosted && mode === "login" && (
                    <button
                      type="button"
                      className="link"
                      onClick={() => change("reset")}
                    >
                      Forgot password?
                    </button>
                  )}
                  <button className="primary wide">
                    {reset
                      ? "Send reset link"
                      : register
                        ? data.hosted
                          ? "Send verification email"
                          : "Create workspace"
                        : "Sign in"}{" "}
                    {reset ? <Mail size={18} /> : <ArrowRight size={18} />}
                  </button>
                  {verify && !reset && (
                    <button className="link wide" value="resend">
                      Resend verification email
                    </button>
                  )}
                  {reset && (
                    <button
                      className="link wide"
                      type="button"
                      onClick={() => change("login")}
                    >
                      Back to sign in
                    </button>
                  )}
                  {data.hosted && !reset && (
                    <small className="legacyhelp">
                      Used a 3.0 password? Choose Create account once with the
                      same email, verify it, then sign in with your new
                      password. Keep your old password ready.
                    </small>
                  )}
                </>
              )}
            </>
          )}
          <button className="link" type="button" onClick={() => nav("privacy")}>
            Privacy & data storage
          </button>
        </form>
      </section>
    </main>
  );
}
export function DeleteAccount({ data, run, api }) {
  const [show, set] = useState(false),
    google = data.method === "google.com";
  const submit = (e) => {
    e.preventDefault();
    let form = new FormData(e.currentTarget);
    run(async () => {
      if (google) form.set("token", await googleToken(data.firebase));
      else if (data.hosted) {
        const auth = await passwordAction(
          data.firebase,
          "login",
          data.user.email,
          form.get("password"),
        );
        if (!auth.token) throw Error("Please verify your email.");
        form.delete("password");
        form.set("token", auth.token);
      }
      await api("account/delete", form);
      localStorage.setItem("nexskill-auth", Date.now().toString());
      location.replace(location.pathname);
    });
  };
  return (
    <div className="panel narrow danger">
      <h2>Delete account</h2>
      <p>
        Erase your{" "}
        {data.hosted
          ? "online account, Firebase sign-in for this project"
          : "local account on this computer"}
        , reports, chats and progress. This cannot be undone. Your Google
        account stays intact.
      </p>
      {show ? (
        <form onSubmit={submit}>
          <label>
            Type DELETE to confirm
            <input name="confirm" required pattern="DELETE" />
          </label>
          {!google && <Password />}
          <button className="outline">
            <Trash2 size={16} />
            {google ? "Confirm with Google and delete" : "Delete permanently"}
          </button>
          <button type="button" onClick={() => set(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <button onClick={() => set(true)}>Delete my account</button>
      )}
    </div>
  );
}
