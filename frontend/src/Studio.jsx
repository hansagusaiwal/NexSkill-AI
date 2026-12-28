import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Flame,
  Orbit,
  Send,
  Timer,
  ArrowRight,
  Award,
  ChevronRight,
  BookOpen,
} from "lucide-react";

function streak(done) {
  const days = new Set(Object.values(done)),
    d = new Date();
  const key = () =>
    [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  if (!days.has(key())) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(key())) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
function Lesson({ t, r, act }) {
  const checked = !!r.done[t.id];
  const quiz = t.quiz;
  return (
    <form
      className={"lesson " + (checked ? "complete" : "")}
      onSubmit={(e) => act(e, "report/" + r.id + "/task")}
    >
      <input name="id" type="hidden" value={t.id} />
      <div className="row">
        <small className="eyebrow">
          Day {t.day} · {t.label || t.topic}
        </small>
        {checked ? <CheckCircle2 /> : <Circle />}
      </div>
      <h3>{t.task}</h3>
      <p>{t.detail}</p>
      {t.budget && <small>{t.budget}</small>}
      {quiz && !checked && (
        <fieldset>
          <legend>{quiz.question}</legend>
          {quiz.options.map((o) => (
            <label key={o}>
              <input type="radio" required name="answer" value={o} />
              {o}
            </label>
          ))}
          <label>
            Work sample or notes
            <textarea
              name="evidence"
              required
              minLength={12}
              maxLength={500}
              placeholder="Describe what you tested, or paste a repository link with your result."
            />
          </label>
          <small>
            Self-reported evidence. Links are saved in this report, not fetched.
          </small>
        </fieldset>
      )}
      {checked && r.work.evidence[t.id] && (
        <blockquote>{r.work.evidence[t.id]}</blockquote>
      )}
      <div className="row">
        <a href={t.url} target="_blank" rel="noreferrer">
          {t.url.includes("youtube") ? "Search tutorials" : "Open lesson"}{" "}
          <ArrowUpRight size={15} />
        </a>
        <button
          className={checked ? "outline" : "primary"}
          aria-pressed={checked}
        >
          {checked ? "Undo" : quiz ? "Check answer" : "Mark complete"}
        </button>
      </div>
    </form>
  );
}
export function Plan({ r, act }) {
  const count = Object.keys(r.done).length;
  const weeks = [...new Set(r.plan.map((t) => t.week))];
  const next = r.plan.find((t) => !r.done[t.id]);
  const [w, select] = useState(next?.week || 1);
  const week = r.plan.filter((t) => t.week === w);
  return (
    <>
      <div className="title">
        <div>
          <span className="eyebrow">{r.role}</span>
          <h1>{r.days ? r.days + "-day roadmap" : "Your roadmap"}</h1>
        </div>
        <strong className="link">
          <Flame />
          {streak(r.done)} day streak
        </strong>
      </div>
      <section className="panel topstrip">
        <div className="row">
          <b>
            {count} / {r.plan.length} tasks ·{" "}
            {Math.round((100 * count) / r.plan.length)}%
          </b>
          <strong className="link">
            <Award />
            {Object.keys(r.work.evidence).length} checkpoints
          </strong>
        </div>
        <progress value={count} max={r.plan.length} />
        <small>
          {r.minutes} min per study day{" "}
          {r.days
            ? "· Days 6–7 each week are for revision. Use remaining days to rehearse your demo."
            : "· Original plan"}
        </small>
      </section>
      <div className="split">
        <div className="panel weeks">
          <h2>Milestones</h2>
          {weeks.map((i) => {
            const items = r.plan.filter((t) => t.week === i),
              done = items.filter((t) => r.done[t.id]).length;
            return (
              <button key={i} onClick={() => select(i)} aria-pressed={i === w}>
                <span>{done === items.length ? "✓" : i}</span>
                <div>
                  {items[0].topic}
                  <small>
                    Week {i} · {done}/{items.length}
                  </small>
                </div>
              </button>
            );
          })}
        </div>
        <div>
          <div className="row weektitle">
            <h2>
              Week {w} · {week[0].topic}
            </h2>
            <small>{week[0].stage}</small>
          </div>
          {week.map((t) => (
            <Lesson key={t.id} {...{ t, r, act }} />
          ))}
          {w < weeks.length && (
            <button
              className="primary"
              onClick={() => {
                select(w + 1);
                window.scrollTo(0, 0);
              }}
            >
              Next week <ArrowRight size={17} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
function Message({ text }) {
  return (
    <article>
      {text.split("\n\n").map((block, i) =>
        i === 0 ? (
          <strong key={i}>{block}</strong>
        ) : block.startsWith("https://") && !block.includes(" ") ? (
          <a key={i} href={block} rel="noreferrer" target="_blank">
            Open learning resource <ArrowUpRight size={15} />
          </a>
        ) : (
          <p key={i}>{block}</p>
        ),
      )}
    </article>
  );
}
export function Mentor({ r, act }) {
  const end = useRef(),
    input = useRef();
  useEffect(() => {
    end.current.scrollTop = end.current.scrollHeight;
  }, [r.chat]);
  const ask = (q) => {
    input.current.value = q;
    input.current.form.requestSubmit();
  };
  const prompts = [
    "What should I study today?",
    "90-day placement plan",
    "Which project is strongest?",
    "Review my last answer",
    "My projects",
    "My certifications",
    "Improve a bullet",
    "My gaps",
    "Interview question",
    "Explain my score",
  ];
  return (
    <>
      <div className="title">
        <div>
          <span className="eyebrow">
            {r.role} · Report {r.id}
          </span>
          <h1>Career mentor</h1>
        </div>
      </div>
      <div className="mentorGrid">
        <section className="panel chat">
          <div className="speaker">
            <Orbit /> <strong>Career mentor</strong>
            <small>
              {r.id === "demo"
                ? "Guest conversation · temporary"
                : "Guided coaching · Last 50 turns saved"}
            </small>
          </div>
          <div className="thread" ref={end} aria-live="polite">
            <article>
              <strong>Where would you like to start?</strong>
              <p>
                {r.summary || r.project} Ask about a project by name, request a
                study plan or select a prompt.
              </p>
            </article>
            {r.chat.map((m, i) => (
              <div key={i}>
                <p className="mine">{m.question}</p>
                <Message text={m.reply} />
              </div>
            ))}
          </div>
          <div className="chips">
            {prompts.map((q) => (
              <button key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => act(e, "report/" + r.id + "/chat")}>
            <input
              ref={input}
              name="question"
              maxLength={600}
              placeholder="Ask about your résumé or next step…"
              aria-label="Message"
              required
            />
            <button className="primary" aria-label="Send">
              <Send size={19} />
            </button>
          </form>
        </section>
        <div className="panel context">
          <span className="eyebrow">Your context</span>
          <h2>{r.role}</h2>
          <p>
            {r.minutes} minutes per day · {Object.keys(r.done).length} tasks
            complete
          </p>
          <h3>Explore a project</h3>
          {r.portfolio?.map((p, i) => (
            <button key={i} onClick={() => ask("Tell me about " + p.name)}>
              {p.name} <ChevronRight size={16} />
            </button>
          ))}
          <h3>Study a gap</h3>
          {r.gaps.map((t) => (
            <button key={t} onClick={() => ask("Teach me " + t)}>
              {t}
              <BookOpen size={15} />
            </button>
          ))}
          <small>
            Retrieves your saved evidence and uses lesson templates. No live web
            search.
          </small>
        </div>
      </div>
    </>
  );
}
function Feedback({ result, card }) {
  return (
    <section className="panel review">
      <span className="eyebrow">Rubric coverage</span>
      <h2>{result.score} / 100</h2>
      <p>{result.feedback}</p>
      {result.marks.map((m) => (
        <div key={m.name} className="rubric">
          <div className="row">
            <strong>{m.name}</strong>
            <b>
              {m.passed ? m.weight : 0}/{m.weight}
            </b>
          </div>
          {!m.passed && <small>{m.tip}</small>}
        </div>
      ))}
      <h3>Answer guide</h3>
      <p>{card.hint}</p>
      <h3>Follow-up</h3>
      <p>{card.follow}</p>
      <small>
        Automated language cues cannot verify facts, code or technical
        correctness.
      </small>
    </section>
  );
}
export function Practice({ r, act }) {
  const [mode, setMode] = useState("All"),
    [i, set] = useState(0),
    [answer, write] = useState(""),
    [timer, tick] = useState(null);
  const attempts = r.work.attempts;
  const modes = ["All", ...new Set(r.cards.map((c) => c.mode)), "Timed mock"];
  const pool = r.cards
    .map((card, index) => ({ ...card, index }))
    .filter((c) => ["All", "Timed mock", c.mode].includes(mode));
  const card = pool[i % pool.length];
  const current = attempts.find(
    (a) => a.index === card.index && a.answer === answer.trim(),
  );
  useEffect(() => {
    if (timer > 0) {
      const id = setTimeout(() => tick(timer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [timer]);
  const reset = (m, n) => {
    setMode(m);
    set(n);
    write("");
    tick(m === "Timed mock" ? 120 : m === "Rapid fire" ? 30 : null);
  };
  return (
    <>
      <div className="title">
        <div>
          <small className="eyebrow">
            {r.role} · {attempts.length} attempts
          </small>
          <h1>Interview studio</h1>
        </div>
        <label>
          Mode
          <select value={mode} onChange={(e) => reset(e.target.value, 0)}>
            {modes.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid">
        <form
          className="panel"
          onSubmit={(e) => {
            act(e, "report/" + r.id + "/practice");
            tick(null);
          }}
        >
          <div className="row">
            <small className="eyebrow">
              {card.mode} · {i + 1} / {pool.length}
            </small>
            {timer !== null && (
              <strong className="link">
                <Timer />
                {timer ? timer + "s" : "Time up · review now"}
              </strong>
            )}
          </div>
          <h2>{card.prompt}</h2>
          <input name="index" type="hidden" value={card.index} />
          <label>
            Your answer
            <textarea
              name="answer"
              value={answer}
              onChange={(e) => write(e.target.value)}
              required
              maxLength={3000}
              rows={9}
              placeholder="Explain the problem, your action and how you verified the result…"
            />
          </label>
          <div className="row">
            <button className="primary" disabled={!answer.trim()}>
              Review answer
            </button>
            <button
              type="button"
              className="link"
              onClick={() => reset(mode, (i + 1) % pool.length)}
            >
              Next question <ArrowRight size={16} />
            </button>
          </div>
          <small>
            {r.id === "demo"
              ? "Guest attempts clear when you leave."
              : "Reviewed answers are saved with this report."}
          </small>
        </form>
        {current ? (
          <Feedback result={current} card={card} />
        ) : (
          <section className="panel">
            <span className="eyebrow">Review guide</span>
            <h2>Answer the actual question first</h2>
            <p>
              Use concrete tools and decisions. Explain what could go wrong and
              how you would detect it. Numbers alone earn no points.
            </p>
            <h3>Most useful revision</h3>
            <p>
              {attempts[0]?.feedback ||
                "Submit an answer to see a six-part breakdown."}
            </p>
          </section>
        )}
      </div>
      <section className="panel week">
        <h2>Recent practice</h2>
        <p>Last 30 attempts · Review how your answers changed.</p>
        {attempts.map((a, j) => (
          <details key={j}>
            <summary>
              {a.score}/100 · {r.cards[a.index]?.prompt}
            </summary>
            <p>{a.answer}</p>
            <strong>{a.feedback}</strong>
            <progress max={100} value={a.score} />
          </details>
        ))}
      </section>
    </>
  );
}
