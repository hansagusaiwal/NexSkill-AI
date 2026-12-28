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
import "./landing.css";
import { Access, DeleteAccount } from "./Access";
import { Home, Privacy } from "./Home";
import { guestAction } from "./guest";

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
async function api(path, body) {
  const response = await fetch(
    "/api/" + path,
    body ? { method: "POST", body, headers: { "X-NexSkill": "1" } } : {},
  );
  const out = await response.json().catch(() => {
    throw Error(
      response.status === 413
        ? "Choose a file under 4 MB."
        : "Service unavailable. Please try again.",
    );
  });
  if (
    response.status === 401 &&
    !["login", "google", "email", "account/delete"].includes(path)
  ) {
    location.replace("/#signin");
    location.reload();
    throw Error("Session expired.");
  }
  if (!response.ok) throw Error(out.error || "Request failed");
  return out;
}
function App() {
  const current = () =>
    ({
      signin: "login",
      signup: "register",
      privacy: "privacy",
      reset: "reset",
    })[location.hash.slice(1)] || "home";
  const [view, show] = useState(current);

  function nav(name) {
    const route = { login: "signin", register: "signup" }[name] || name;
    if (name === "home") history.replaceState(null, "", location.pathname);
    else location.hash = route;
    show(name);
    warn("");
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const route = () => show(current());
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);

  const [data, setData] = useState(null),
    [r, setReport] = useState(null),
    [page, setPage] = useState("Overview"),
    [menu, toggle] = useState(false),
    [error, warn] = useState(""),
    [busy, wait] = useState(false);
  const guest = !!data?.guest;
  const mode =
    (view === "reset" && (!data?.hosted || data?.inviteOnly)) ||
    (view === "register" && data?.inviteOnly)
      ? "login"
      : view;
  function demo() {
    run(async () => {
      const sample = await api("demo");
      setData({
        ...data,
        guest: true,
        user: { name: "Guest", goal: sample.role, minutes: sample.minutes },
        history: [],
      });
      setReport(sample);
      go("Overview");
    });
  }
  function leave(target = "home") {
    setData({ ...data, user: null, guest: false });
    setReport(null);
    toggle(false);
    nav(target);
  }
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
    if (state.user) nav("home");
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
      if (guest) {
        const updated = await guestAction(api, r, path, body);
        setReport(updated);
        if (path.endsWith("/chat")) e.target.reset();
        return;
      }
      const out = await api(path, body);
      if (path === "logout") nav("home");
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
        <p role="status" className="boot">
          {error
            ? "Unable to connect. Refresh to retry."
            : "Opening workspace…"}
        </p>
      ) : !u ? (
        view === "home" ? (
          <Home {...{ Brand, data, nav, demo }} />
        ) : view === "privacy" ? (
          <Privacy {...{ data, nav }} />
        ) : (
          <Access
            {...{
              Brand,
              ProfileFields,
              data,
              mode,
              nav,
              run,
              api,
              load,
              go,
            }}
          />
        )
      ) : (
        <div className="shell">
          {menu && <div className="veil" onClick={() => toggle(false)} />}
          <aside className={menu ? "open" : ""}>
            <Brand />
            <button
              className="add"
              onClick={() =>
                guest
                  ? leave(data.inviteOnly ? "login" : "register")
                  : go("New analysis")
              }
            >
              <Plus size={19} />
              {guest ? "Get started" : "New analysis"}
            </button>
            <small>WORKSPACE</small>
            {Object.entries(tabs)
              .filter(
                ([name]) => !guest || !["History", "Settings"].includes(name),
              )
              .map(([v, Icon]) => (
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
                  {guest
                    ? "Sample workspace"
                    : data.hosted
                      ? "Verified account"
                      : data.linked
                        ? "Google linked"
                        : "Local account"}
                </small>
              </div>
              <button
                title="Sign out"
                aria-label="Sign out"
                onClick={() => (guest ? leave() : act(null, "logout"))}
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
                <span className="spark" /> Studio 3.1
              </small>
              <button aria-label="Toggle theme" onClick={() => theme(!dark)}>
                {dark ? <Sun /> : <Moon size={19} />}
              </button>
            </header>
            {guest && (
              <div className="guest">
                <span>
                  Guest demo · Sample data only. Progress clears on exit or
                  refresh.
                </span>
                <button onClick={() => leave()}>Exit demo</button>
              </div>
            )}
            <div className="content" key={page + (r?.id || 0)}>
              {page === "New analysis" && <Upload {...props} />}
              {page === "Overview" && r && <Report {...props} />}
              {page === "Roadmap" && r && <Plan {...props} />}
              {page === "Mentor" && r && <Mentor {...props} />}
              {page === "Practice" && r && <Practice {...props} />}
              {page === "History" && <Archive {...props} />}
              {page === "Settings" && (
                <>
                  <form
                    className="panel narrow"
                    onSubmit={(e) => act(e, "profile")}
                  >
                    <h2>Profile settings</h2>
                    <p>{u.email} · Changes apply to new analyses.</p>
                    <div>
                      {data.hosted ? (
                        <p>
                          Verified with{" "}
                          {data.method === "password" ? "email" : "Google"}
                        </p>
                      ) : data.linked ? (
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
                  <DeleteAccount {...{ data, api, run }} />
                </>
              )}
            </div>
          </main>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
