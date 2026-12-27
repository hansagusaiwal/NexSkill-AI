import { googleToken } from "./google";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  LayoutDashboard,
  Map,
  MessagesSquare,
  AudioLines,
  History,
  Settings,
  Sun,
  Moon,
  LogOut,
  ScanLine,
  Plus,
  ShieldCheck,
  Orbit,
  Target,
} from "lucide-react";
import { Upload, Report, Plan, Mentor, Practice, Archive } from "./Workspace";
import "./style.css";

const tabs = {
  Overview: LayoutDashboard,
  Roadmap: Map,
  Mentor: MessagesSquare,
  Practice: AudioLines,
  History: History,
  Settings: Settings,
};
function Brand() {
  return (
    <div className="brand">
      <i>
        <Orbit size={25} />
      </i>
      NexSkill <span>AI</span>
    </div>
  );
}
function ProfileFields({ data }) {
  const u = data.user;
  return (
    <>
      <label>
        Your name
        <input
          name="name"
          required
          maxLength={50}
          defaultValue={u?.name}
          placeholder="Your first name"
        />
      </label>
      <label>
        Career goal
        <select name="goal" defaultValue={u?.goal}>
          {data.roles.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label>
        Daily study time
        <select name="minutes" defaultValue={u?.minutes || 45}>
          {[45, 90, 135, 180].map((v) => (
            <option value={v} key={v}>
              {v} minutes
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
function Login({ data, act, google }) {
  const [register, set] = useState(true);
  const invited = data.inviteOnly ?? data.hosted;
  return (
    <main className="welcome">
      <section className="hero">
        <Brand />
        <div>
          <span className="eyebrow">
            <span className="spark" /> CAREER STUDIO / 3.0
          </span>
          <h1>
            From résumé
            <br />
            to <em>roadmap.</em>
          </h1>
          <p>
            Find the skills your next role needs. Turn a real job description
            into a study plan and practise with your own project examples.
          </p>
        </div>
        <div className="journey">
          {[
            [ScanLine, "Analyse"],
            [Target, "Prioritise"],
            [Map, "Practise"],
          ].map(([Icon, name]) => (
            <div key={name}>
              <Icon />
              {name}
            </div>
          ))}
        </div>
        <small>
          <ShieldCheck size={18} />{" "}
          {data.hosted
            ? invited
              ? "Private demo · Google sign-in"
              : "Email or Google sign-in"
            : "Local résumé analysis · Optional Google login"}
        </small>
      </section>
      <section className="access">
        <form
          className="panel"
          onSubmit={(e) => act(e, register ? "register" : "login")}
        >
          {!invited && (
            <>
              <div className="switch">
                {["Create account", "Sign in"].map((v, i) => (
                  <button
                    type="button"
                    key={v}
                    className={register === !i ? "selected" : ""}
                    onClick={() => set(!i)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <h2>{register ? "Set up your workspace" : "Welcome back"}</h2>
            </>
          )}
          {invited && (
            <>
              <h2>Invited accounts only</h2>
              <p>
                Use the sample résumé. Extracted text, reports, chat and
                practice answers are stored online until you delete the report
                in History. Your account remains.
              </p>
            </>
          )}
          <button
            type="button"
            className="outline wide google"
            onClick={() => google(false)}
          >
            Sign in with Google
          </button>
          {!data.firebase && (
            <small>Google setup pending · See docs/GOOGLE.md</small>
          )}
          {!invited && (
            <>
              <p>Or use your email and password</p>
              {register && <ProfileFields data={data} />}
              <label>
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Password
                <input
                  required
                  type="password"
                  autoComplete={register ? "new-password" : "current-password"}
                  minLength="8"
                  maxLength="200"
                  name="password"
                  placeholder="At least 8 characters"
                />
              </label>
              <button className="primary wide">
                {register ? "Create workspace" : "Sign in"}{" "}
                <ArrowRight size={18} />
              </button>
            </>
          )}
          {data.hosted && !invited && (
            <small>
              Reports, extracted résumé text, chats and practice answers are
              stored online. Delete reports in History.
            </small>
          )}
        </form>
      </section>
    </main>
  );
}
async function api(path, body) {
  const response = await fetch(
    "/api/" + path,
    body ? { method: "POST", body, headers: { "X-NexSkill": "1" } } : {},
  );
  const out = await response.json();
  if (!response.ok) throw Error(out.error || "Request failed");
  return out;
}
function App() {
  const [data, setData] = useState(null),
    [r, setReport] = useState(null),
    [page, setPage] = useState("Overview"),
    [menu, toggle] = useState(false),
    [error, warn] = useState(""),
    [busy, wait] = useState(false);
  const [dark, theme] = useState(localStorage.theme === "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.theme = dark ? "dark" : "light";
  }, [dark]);
  function go(v) {
    setPage(v);
    toggle(false);
    warn("");
    window.scrollTo(0, 0);
  }
  async function run(fn) {
    if (busy) return;
    wait(true);
    warn("");
    try {
      await fn();
    } catch (e) {
      warn(e.message);
    } finally {
      wait(false);
    }
  }
  async function load(state, id) {
    const current = id || state.history?.[0]?.id;
    setReport(current ? await api("report/" + current) : null);
    setData(state);
    go(current ? "Overview" : "New analysis");
  }
  useEffect(() => {
    run(async () => load(await api("state")));
  }, []);
  function act(e, path) {
    e?.preventDefault();
    const body = e ? new FormData(e.currentTarget) : new FormData();
    run(async () => {
      const out = await api(path, body);
      if (["login", "register", "logout"].includes(path))
        localStorage.setItem("nexskill-auth", Date.now().toString());
      if (path === "upload") {
        setData(await api("state"));
        setReport(out);
        go("Overview");
      } else if (path === "profile") {
        setData(out);
        go(r ? "Overview" : "New analysis");
      } else if (
        path.endsWith("/chat") ||
        path.endsWith("/task") ||
        path.endsWith("/practice")
      ) {
        setReport(out);
        if (path.endsWith("/chat")) e.target.reset();
      } else await load(out);
    });
  }
  function google(link) {
    run(async () => {
      const form = new FormData();
      form.set("token", await googleToken(data.firebase));
      if (link) form.set("link", "yes");
      const out = await api("google", form);
      if (link) setData(out);
      else {
        localStorage.setItem("nexskill-auth", Date.now().toString());
        await load(out);
        if (!out.history.length) go("Settings");
      }
    });
  }
  useEffect(() => {
    const sync = (e) => {
      if (e.key === "nexskill-auth" || e.persisted) location.reload();
    };
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  const props = {
    google,
    data,
    r,
    go,
    act,
    open: (id) => run(() => load(data, id)),
  };
  const u = data?.user;
  return (
    <>
      {error && (
        <div className="toast" role="alert">
          {error}
          <button onClick={() => warn("")} aria-label="Dismiss">
            <X />
          </button>
        </div>
      )}
      {busy && (
        <div className="busy" role="status">
          Working…
        </div>
      )}
      {!data ? (
        <p>Opening workspace…</p>
      ) : !u ? (
        <Login {...props} />
      ) : (
        <div className="shell">
          {menu && <div className="veil" onClick={() => toggle(false)} />}
          <aside className={menu ? "open" : ""}>
            <Brand />
            <button className="add" onClick={() => go("New analysis")}>
              <Plus size={19} />
              New analysis
            </button>
            <small>WORKSPACE</small>
            {Object.entries(tabs).map(([v, Icon]) => (
              <button
                key={v}
                disabled={!r && !["History", "Settings"].includes(v)}
                className={page === v ? "active" : ""}
                onClick={() => go(v)}
              >
                <Icon size={19} />
                {v}
              </button>
            ))}
            <div className="account">
              <b>{u.name[0].toUpperCase()}</b>
              <div>
                {u.name}
                <small>
                  {data.linked
                    ? "Google linked"
                    : data.hosted
                      ? "Email account"
                      : "Local account"}
                </small>
              </div>
              <button
                title="Sign out"
                aria-label="Sign out"
                onClick={() => act(null, "logout")}
              >
                <LogOut size={18} />
              </button>
            </div>
          </aside>
          <main className="desk">
            <header>
              <button
                className="mobile"
                aria-label="Open menu"
                onClick={() => toggle(true)}
              >
                <Menu />
              </button>
              <strong>{page}</strong>
              <span className="spacer" />
              <small>
                <span className="spark" /> Studio 3.0
              </small>
              <button aria-label="Toggle theme" onClick={() => theme(!dark)}>
                {dark ? <Sun /> : <Moon size={19} />}
              </button>
            </header>
            <div className="content" key={page + (r?.id || 0)}>
              {page === "New analysis" && <Upload {...props} />}
              {page === "Overview" && r && <Report {...props} />}
              {page === "Roadmap" && r && <Plan {...props} />}
              {page === "Mentor" && r && <Mentor {...props} />}
              {page === "Practice" && r && <Practice {...props} />}
              {page === "History" && <Archive {...props} />}
              {page === "Settings" && (
                <form
                  className="panel narrow"
                  onSubmit={(e) => act(e, "profile")}
                >
                  <h2>Profile settings</h2>
                  <p>{u.email} · Changes apply to new analyses.</p>
                  <div>
                    {data.linked ? (
                      <p>Google account linked</p>
                    ) : (
                      <button
                        type="button"
                        className="outline"
                        onClick={() => google(true)}
                      >
                        Link Google account
                      </button>
                    )}
                  </div>
                  <ProfileFields data={data} />
                  <button className="primary">
                    Save changes <ArrowUpRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </main>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
