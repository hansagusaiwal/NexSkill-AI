import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  ScanLine,
  Route,
  MessagesSquare,
  AudioLines,
  Check,
  Code2,
  Plus,
  ChevronRight,
  ShieldCheck,
  MapPin,
  ArrowLeft,
} from "lucide-react";
const steps = [
  [
    ScanLine,
    "Read your résumé",
    "Upload a text PDF, a TXT file, or paste your experience. Choose a role and add a job description for a closer comparison.",
  ],
  [
    Route,
    "Plan your next project",
    "See what’s missing, then work through a 30, 60 or 90-day plan with exercises, quizzes and weekly checkpoints.",
  ],
  [
    AudioLines,
    "Rehearse the interview",
    "Explain a real project, describe what failed and review your answer against a role-specific rubric.",
  ],
];
function Illustration() {
  return (
    <svg viewBox="0 0 540 290" className="hills" aria-hidden="true">
      <defs>
        <linearGradient id="a" x2="0" y2="1">
          <stop stopColor="#c1efdb" />
          <stop offset="1" stopColor="#f9f7de" />
        </linearGradient>
        <linearGradient id="b" x2=".6" y2=".8">
          <stop stopColor="#49bb96" />
          <stop offset="1" stopColor="#087c70" />
        </linearGradient>
        <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".65" fill="#073a36" opacity=".18" />
        </pattern>
      </defs>
      <rect width="540" height="290" fill="url(#a)" />
      <circle cx="385" cy="101" r="67" fill="#fff4b7" />
      <path
        d="M0 141Q62 94 134 148T274 142T422 113T540 112V290H0"
        fill="#9edcc1"
      />
      <path d="M0 160Q87 85 229 168T462 147L540 116V290H0" fill="#73c6a8" />
      <path
        d="M0 231C93 174 202 225 294 148S456 42 540 143V290H0"
        fill="url(#b)"
      />
      <path
        d="M0 232C93 174 202 225 294 148S456 42 540 143V290H0"
        fill="url(#grain)"
      />
      <path
        d="M0 147C100 172 112 243 283 219S468 129 540 166V290H0"
        fill="#0d625a"
      />
      <path d="M0 247Q115 174 273 237T540 193V290H0" fill="#0b4345" />
      <path
        d="M62 290C128 201 392 239 313 197C212 145 405 157 399 106L403 106C408 157 263 150 335 187C464 254 197 227 160 290Z"
        fill="#fff5cf"
      />
      {[
        [231, 235],
        [314, 190],
        [376, 134],
      ].map(([x, y], i) => (
        <g key={i} transform={"translate(" + x + " " + y + ")"}>
          <circle r="10" fill="#07373b" stroke="#fbf9e7" strokeWidth="3" />
          <circle r="3" fill="#adf5d2" />
        </g>
      ))}
      <path d="M401 105V38" stroke="#0e3637" strokeWidth="3" />
      <path
        d="M402 38Q417 31 432 40T462 40L456 55L462 67Q446 73 432 65T402 64Z"
        fill="#ff814e"
      />
      {[
        [112, 92],
        [150, 76],
        [175, 108],
      ].map(([x, y], i) => (
        <path
          key={i}
          transform={"translate(" + x + " " + y + ")"}
          d="M-9 -3 Q-2 -3 0 3 Q4 -3 10 -3"
          fill="none"
          stroke="#235450"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
function Preview({ demo }) {
  const [focus, pick] = useState(0);
  const views = [
    [
      "73%",
      "Skill coverage",
      "8 of 11 target skills appear in the sample.",
      "Docker",
      "TypeScript",
      "Testing",
    ],
    [
      "60 days",
      "Study plan",
      "8 weeks at 45 minutes per study day.",
      "Build",
      "Test",
      "Review",
    ],
    [
      "7 modes",
      "Interview practice",
      "How would you diagnose a failed Docker health check?",
      "Technical",
      "HR",
      "Project",
    ],
  ];
  const [n, label, caption, ...tags] = views[focus];
  return (
    <div className="showcase">
      <Illustration />
      <div className="peek">
        <div className="peekhead">
          <i>
            <Code2 />
          </i>
          <div>
            <small>SAMPLE REPORT</small>
            <b>Full Stack Developer</b>
          </div>
          <button onClick={demo} title="Open guest workspace">
            <ArrowUpRight />
          </button>
        </div>
        <div className="pick">
          {["Skills", "Roadmap", "Practice"].map((t, i) => (
            <button key={t} aria-pressed={focus === i} onClick={() => pick(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="numbers" key={focus} aria-live="polite">
          <b>{n}</b>
          <div>
            <strong>{label}</strong>
            <small>{caption}</small>
          </div>
        </div>
        <div className="pills">
          {focus === 0 && <small>Gaps</small>}
          {tags.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Home({ data, nav, demo, Brand }) {
  const start = () => nav(data.inviteOnly ? "login" : "register");
  const faq = [
    [
      "Can I try it without an account?",
      "Yes. Explore the sample report, check off tasks, ask the mentor and review practice answers. Demo activity resets when you refresh or leave.",
    ],
    [
      "What does the percentage mean?",
      "Skill coverage counts mentions against a checklist. Job match uses the skills in the posting alone. These scores cannot verify experience or predict an interview.",
    ],
    [
      "How does the mentor answer?",
      "It retrieves evidence from your report and uses local coaching rules and exercises. It has no live employer data. Review technical claims yourself.",
    ],
    [
      "Where does my résumé go?",
      data.hosted
        ? "The server extracts text from your file. Extracted sections, saved reports and activities stay in the account database until deleted. Try the fictional demo before uploading personal data."
        : "This local installation stores extracted sections, reports and activity on this computer. Your original document is discarded after extraction.",
    ],
    [
      "How do I get my 3.0 reports back?",
      data.hosted
        ? "Google users can sign in as usual. For a previous email account, choose Create account with the same address, verify the email and sign in. Enter your original 3.0 password when prompted to reconnect the workspace."
        : "Sign in on the same computer using your original local account. Local data stays separate from hosted reports.",
    ],
  ];
  return (
    <div className="front">
      <nav className="wrap">
        <Brand />
        <div className="anchors">
          <a href="#guide">How it works</a>
          <a href="#mentor">Mentor</a>
          <a href="#faq">FAQ</a>
        </div>
        <button onClick={() => nav("login")}>Sign in</button>
        <button className="solid" onClick={start}>
          Get started <ArrowUpRight size={16} />
        </button>
      </nav>
      <main>
        <section className="wrap opening">
          <div className="pitch">
            <div className="kicker">
              <i />
              Career studio for developers
            </div>
            <h1>
              From résumé
              <br />
              to <em>roadmap.</em>
            </h1>
            <p>
              Find the gaps between your projects and the role you want. Build a
              study plan and practise explaining your work.
            </p>
            <div className="cta">
              <button className="solid" onClick={start}>
                Analyse my résumé <ArrowRight size={18} />
              </button>
              <button className="demo" onClick={demo}>
                <Play size={15} fill="currentColor" />
                Explore demo
              </button>
            </div>
            <small>
              <ShieldCheck size={16} /> Try the demo without signing up
            </small>
          </div>
          <Preview demo={demo} />
        </section>
        <section id="guide" className="guide">
          <div className="wrap">
            <div className="kicker">How it works</div>
            <h2>
              One target role. <em>Three steps.</em>
            </h2>
            <div className="steps">
              {steps.map(([Icon, h, p], i) => (
                <article key={h}>
                  <div>
                    <Icon />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="mentor" className="wrap talk">
          <div className="convo">
            <strong>
              <MessagesSquare />
              Career mentor
            </strong>
            <p>What should I build to show Docker skills?</p>
            <p>
              Containerise your project tracker. Start it on a local port and
              test the health endpoint. Then break the port mapping and document
              how you diagnosed it.
            </p>
            <small>Example conversation · Fictional résumé</small>
          </div>
          <div>
            <div className="kicker">Guided practice</div>
            <h2>
              Turn a skill gap
              <br />
              into <em>evidence.</em>
            </h2>
            <p>
              Ask about a project on your résumé. Get an exercise, a way to test
              it and a question you can practise before the interview.
            </p>
            <button className="solid" onClick={demo}>
              Open sample workspace <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <section className="wrap faqs" id="faq">
          <h2>
            Questions <em>answered.</em>
          </h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <button onClick={() => nav("privacy")}>Privacy</button>
        <a href="https://github.com/hansagusaiwal/NexSkill-AI">
          GitHub <ArrowUpRight size={14} />
        </a>
        <span>Built by Hansa Gusaiwal</span>
      </footer>
    </div>
  );
}
export function Privacy({ data, nav }) {
  return (
    <main className="policy panel">
      <button onClick={() => nav("home")}>
        <ArrowLeft size={16} />
        Home
      </button>
      <h1>Privacy & data storage</h1>
      <h3>Guest demo</h3>
      <p>
        The demo uses a fictional résumé. The server processes questions and
        practice answers to respond. Guest activity stays in this tab’s memory
        and clears on exit or refresh. Avoid entering personal information.
      </p>
      <h3>Accounts and uploads</h3>
      <p>
        {data.hosted
          ? "This deployment uses Vercel for processing, Firebase for sign-in and transactional emails, and Neon Postgres for storage."
          : "This installation uses a local, unencrypted SQLite database. Sign in with Google only if you wish to use Firebase."}{" "}
        We process your name, email, career settings and uploaded text to
        provide your workspace. We discard the original file after extraction.
        Reports contain extracted text, skills, conversations, task notes and
        interview attempts. No user content goes into model training.
      </p>
      <h3>Retention and deletion</h3>
      <p>
        Reports remain until you remove them in History or delete your workspace
        in Settings. Keep copies of anything you want to retain. Deletion does
        not remove downloaded files, independent workspaces, service logs or
        provider backups.{" "}
        {data.hosted
          ? "A keyed digest of the connecting IP supports request limits. Counters expire after five minutes and are cleaned on subsequent requests. Hosted sessions expire within an hour."
          : "Local history is separate from the online service."}{" "}
        The browser saves a theme preference and a timestamp to coordinate
        sign-in across tabs.
      </p>
      <h3>Your choices</h3>
      <p>
        Only upload documents you have permission to use. Remove contact details
        you don’t need for the analysis. Scores are study guidance. External
        resources follow their own policies.
      </p>
      <a href="https://github.com/hansagusaiwal">
        Contact the project maintainer via GitHub <ChevronRight size={16} />
      </a>
    </main>
  );
}
