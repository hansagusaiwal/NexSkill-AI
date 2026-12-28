import React, { useState, useRef, useEffect } from "react";
import {
  FileUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Download,
  Trash2,
  Send,
  Orbit,
  Sparkles,
  FileText,
  ArrowUp,
  Flame,
} from "lucide-react";
import sample from "./sample.txt?raw";

function Title({ tag, title, children }) {
  return (
    <div className="title">
      <div>
        <small className="eyebrow">{tag}</small>
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}
function Tags({ items, missing }) {
  return (
    <div className="tags">
      {items.length ? (
        items.map((t) => (
          <span key={t} className={missing ? "missing" : ""}>
            {t}
          </span>
        ))
      ) : (
        <p>
          {missing
            ? "All checklist skills found."
            : "No recognised skills here."}
        </p>
      )}
    </div>
  );
}
const date = (v) =>
  new Date(v).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export function Upload({ data, act }) {
  const [text, setText] = useState(""),
    [file, setFile] = useState(""),
    ref = useRef();
  return (
    <>
      <Title tag="01 / GET STARTED" title="Analyse your résumé" />
      <form onSubmit={(e) => act(e, "upload")} className="grid">
        <section className="panel">
          <div className="row">
            <h2>Résumé</h2>
            <button
              type="button"
              className="link"
              onClick={() => {
                ref.current.value = "";
                setFile("");
                setText(sample);
              }}
            >
              Try sample <ArrowUpRight size={15} />
            </button>
          </div>
          <label className="drop">
            <input
              type="file"
              name="resume"
              ref={ref}
              accept=".txt,.pdf"
              onChange={(e) => {
                setFile(e.target.files[0]?.name || "");
                setText("");
              }}
            />
            <FileUp size={34} />
            <strong>{file || "Drop a file or browse"}</strong>
            <small>Text PDF or TXT · Up to 4 MB</small>
          </label>
          {file ? (
            <button
              type="button"
              onClick={() => {
                ref.current.value = "";
                setFile("");
              }}
            >
              Remove file
            </button>
          ) : (
            <label>
              Or paste résumé text
              <textarea
                rows="9"
                value={text}
                required
                name="text"
                onChange={(e) => setText(e.target.value)}
                placeholder="Include headings like Education, Skills and Projects…"
              />
            </label>
          )}
          <p>
            Use English text.{" "}
            {data.hosted
              ? "Your file is processed on the server. Extracted sections are stored in your online workspace."
              : "Extracted sections are stored on this computer."}{" "}
            The original file is discarded.
          </p>
        </section>
        <section className="panel">
          <h2>Target role</h2>
          <label>
            Role
            <select name="role" defaultValue={data.user.goal}>
              {data.roles.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Company (optional)
            <input
              name="company"
              maxLength={90}
              placeholder="Where would you like to work?"
            />
          </label>
          <label>
            Job description (optional)
            <textarea
              rows="6"
              maxLength={20000}
              name="jd"
              placeholder="Paste the responsibilities and requirements to compare skills…"
            />
          </label>
          <label>
            Roadmap duration
            <select name="days" defaultValue="60">
              {[30, 60, 90].map((n) => (
                <option key={n} value={n}>
                  {n} days
                </option>
              ))}
            </select>
          </label>
          <button className="primary wide">
            Analyse résumé <ArrowRight size={19} />
          </button>
          <p>
            Study time · {data.user.minutes} minutes per day. Change this in
            Settings.
          </p>
        </section>
      </form>
    </>
  );
}
function Meter({ n, label, detail }) {
  return (
    <div className="metric">
      <div className="ring" style={{ "--n": n * 3.6 + "deg" }}>
        <b>{n}%</b>
      </div>
      <div>
        <strong>{label}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}
export function Report({ r, go }) {
  return (
    <>
      <Title
        tag={"REPORT " + r.id + " / " + date(r.created)}
        title={r.role + (r.company ? " · " + r.company : "")}
      >
        {r.id === "demo" ? (
          <button className="outline" onClick={() => window.print()}>
            Print sample
          </button>
        ) : (
          <a className="outline noPrint" href={"/api/report/" + r.id + "/pdf"}>
            <Download size={17} />
            Download PDF
          </a>
        )}
      </Title>
      {r.version === 3 ? (
        <section className="intro">
          <div>
            <span className="eyebrow">Your next move</span>
            <h2>{r.summary}</h2>
            <button onClick={() => go("Mentor")}>
              Ask your mentor <ArrowRight size={18} />
            </button>
          </div>
          <div className="orbit">
            <strong>{r.found.length}</strong>
            <span>skills detected</span>
          </div>
        </section>
      ) : (
        <p className="panel">
          Saved 2.x report. Run a new analysis to use the new parser and
          roadmap.
        </p>
      )}
      <section className="metrics panel">
        <Meter
          n={r.coverage}
          label="Skill coverage"
          detail={
            r.matched.length +
            " of " +
            (r.matched.length + r.gaps.length) +
            " target skills"
          }
        />
        <Meter
          n={r.readiness}
          label="Résumé checks"
          detail={r.checks.filter((c) => c[1]).length + " of 6 signals"}
        />
        {r.jobScore != null ? (
          <Meter
            n={r.jobScore}
            label="Job match"
            detail={r.requested.length + " recognised skills"}
          />
        ) : (
          <div>
            <strong>Job match</strong>
            <small>
              {r.jobGiven
                ? "No recognised job skills."
                : "Add a job posting to compare."}
            </small>
          </div>
        )}
      </section>
      <div className="grid">
        <div className="stack">
          <section className="panel">
            <h2>Skill map</h2>
            <p>
              Target skills combine your role checklist and recognised job
              requirements. Missing mentions may still be skills you possess.
            </p>
            <h3>Matched · {r.matched.length}</h3>
            <Tags items={r.matched} />
            <h3>Missing mentions · {r.gaps.length}</h3>
            <Tags items={r.gaps} missing />
            {!!r.requested.length && (
              <>
                <h3>From the posting</h3>
                <Tags items={r.requested} />
              </>
            )}
            {Object.values(r.related || {}).map((v) => (
              <p className="hint" key={v}>
                {v}
              </p>
            ))}
            {r.portfolio?.length > 0 && (
              <>
                <h3>Project evidence · {r.portfolio.length}</h3>
                {r.portfolio.map((p, i) => (
                  <details key={i}>
                    <summary>
                      {p.name} · {p.description}
                    </summary>
                    {p.bullets.map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </details>
                ))}
              </>
            )}
            <details>
              <summary>All detected skills and sections</summary>
              <Tags items={r.found} />
              {Object.entries(r.sections).map(([name, lines]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  {lines.map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                </div>
              ))}
            </details>
          </section>
          <section className="panel">
            <h2>Document checks</h2>
            <p>
              Six equally weighted text signals. This is a writing aid, not an
              employer’s ATS rating.
            </p>
            {r.checks.map(([name, pass]) => (
              <div key={name} className="check">
                {pass ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Circle className="amber" size={18} />
                )}
                {name}
                <small>{pass ? "Found" : "Review"}</small>
              </div>
            ))}
            <h3>Suggested edits</h3>
            {r.advice.map((t) => (
              <p key={t}>• {t}</p>
            ))}
          </section>
        </div>
        <div className="stack">
          <section className="callout">
            <small className="eyebrow">
              <Sparkles size={17} /> NEXT FOCUS
            </small>
            <h2>
              {r.plan.find((t) => !r.done[t.id])?.topic ||
                "Review your progress"}
            </h2>
            <p>
              {r.plan.find((t) => !r.done[t.id])?.task ||
                "All tasks complete. Update your résumé."}
            </p>
            <button onClick={() => go("Roadmap")}>
              View roadmap <ArrowRight size={16} />
            </button>
          </section>
          <section className="panel">
            <h2>Career directions</h2>
            <p>
              Percentages show skill mentions on each checklist. Proficiency
              needs project evidence.
            </p>
            {r.directions?.map((x) => (
              <div key={x.name} className="direction">
                <div className="row">
                  <strong>{x.name}</strong>
                  <b>{x.coverage}%</b>
                </div>
                <progress max={100} value={x.coverage} />
                <small>{x.signals.join(" · ")}</small>
              </div>
            ))}
            {r.directions && (
              <p>
                Bars show checklist coverage. Ranking uses 90% skills and 10%
                occupational model.
              </p>
            )}
            <h3>Model signals</h3>
            <p>
              Ranked by similarity to occupational tasks. Matching terms are
              shown below.
            </p>
            {r.families.length ? (
              r.families.map((f, i) => (
                <div className="family" key={f.name}>
                  <b>0{i + 1}</b>
                  <div>
                    <strong>{f.name}</strong>
                    <small>{f.signals.join(" · ")}</small>
                  </div>
                </div>
              ))
            ) : (
              <p>More descriptive work samples needed.</p>
            )}
            <small>
              O*NET 30.0 · Six broad families. Exploratory, not a prediction of
              hiring success.
            </small>
          </section>
          <section className="panel">
            <h2>Portfolio project</h2>
            <p>{r.project}</p>
            <button className="link" onClick={() => go("Mentor")}>
              Discuss with mentor <ArrowRight size={16} />
            </button>
          </section>
        </div>
      </div>
    </>
  );
}
export { Plan, Mentor, Practice } from "./Studio";
export function Archive({ data, act, open }) {
  return (
    <>
      <Title tag="YOUR ACCOUNT" title="Analysis history" />
      <section className="panel">
        <p>
          Changes compare skill coverage with the previous report for the same
          role. Different job descriptions can change the checklist.
        </p>
        {!data.history.length && <p>No reports yet.</p>}
        {data.history.map((h, i) => {
          const prev = data.history.slice(i + 1).find((o) => o.role === h.role);
          const change = prev ? h.coverage - prev.coverage : null;
          return (
            <div className="history" key={h.id}>
              <button onClick={() => open(h.id)}>
                <FileText />
                <div>
                  {h.role} {h.company}
                  <small>
                    #{h.id} · {date(h.created)}
                  </small>
                </div>
              </button>
              <strong>
                {h.coverage}%
                {prev && (
                  <small>
                    {change > 0 ? "+" : ""}
                    {change} pts
                  </small>
                )}
              </strong>
              <button
                aria-label="Delete report"
                onClick={() => {
                  if (
                    confirm("Delete this report, tasks and chat permanently?")
                  )
                    act(null, "report/" + h.id + "/delete");
                }}
              >
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
      </section>
    </>
  );
}
