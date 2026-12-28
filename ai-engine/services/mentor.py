"""Transparent local retrieval and coaching. Only this report supplies user facts."""

import re
from .catalog import ROLES, RESOURCES
from .roadmap import lesson
from .parser import skills


def joined(values):
    return ", ".join(values) or "none recorded"


def bullets(values):
    return "\n".join("• " + x for x in values)


def reply(title, *blocks):
    return "\n\n".join([title, *[b for b in blocks if b]])


def respond(r, question, done, previous):
    q = question.casefold()

    def asks(pattern):
        return re.search(pattern, q)

    projects = r.get("portfolio", [])
    pending = [t for t in r["plan"] if str(t["id"]) not in done]
    role = r["role"]
    first = (r["gaps"] or r["matched"])[0]
    base = r.get("base", "a portfolio project")
    anchor = f'For {role}, I found {len(r["matched"])} of {len(r["matched"])+len(r["gaps"])} target skills. Your current evidence includes {joined(r["matched"][:5])}.'
    primary = pending[0]["topic"] if pending else first
    topic = next((s for s in skills(question) if s not in ["SQL"] or "sql" in q), None)
    project = next((p for p in projects if p["name"].lower() in q), None)
    follow = asks(
        r"\b(it|that|more|another|continue|expand|example|this|them|explain further)\b"
    )
    if follow and not project and not topic:
        context = next(
            (
                t["intent"]
                for t in reversed(r.get("chat", [])[-5:])
                if ":" in t["intent"]
            ),
            previous,
        )
        kind, _, name = context.partition(":")
        if kind == "skill":
            topic = name
        if kind == "project":
            project = next((p for p in projects if p["name"] == name), None)
        if asks("more|example|expand|continue|explain further") and (project or topic):
            focus = topic or primary
            target = project["name"] if project else base
            scenario = {
                "Docker": "Suppose the app listens on port 8000 inside the container and the browser uses 5050. Publish 127.0.0.1:5050:8000. If the container starts but the request fails, compare the mapped port with the process logs and check the app listens on the container interface.",
                "REST": "Try GET /api/projects?page=1 and then page=-1. Expect 200 with a list for the first request and 400 with a clear error for the second. Verify that neither call changes the stored projects.",
                "Kubernetes": "Use a local cluster. Give the Service a selector that differs from the Pod label. Compare ready Pods with Service endpoints. Align the labels and repeat the request.",
            }.get(focus, lesson(focus)[1])
            return context, reply(
                f"{target} · {focus} walkthrough",
                "Practice scenario",
                scenario,
                "Record the test\n1. Write your expected output before running it.\n2. Change one input and capture the failure.\n3. Restore the working version and compare the outputs.",
                "Evidence to keep\n" + lesson(focus)[2],
                "Interview rehearsal\nExplain how you isolated the cause. What other explanation did your test rule out?",
            )
    if asks("last answer|my answer|last attempt|recent attempt|review my interview"):
        attempts = r.get("work", {}).get("attempts", [])
        if not attempts:
            return "review", reply(
                "Interview coaching",
                "Review an answer in Practice first. Then ask me to review your last answer here.",
                "Start with a decision in "
                + base
                + ". Describe what failed, the change you made and how you tested it.",
            )
        a = attempts[0]
        card = r["cards"][a["index"]]
        return "review", reply(
            "Your last practice answer · " + str(a["score"]) + "/100",
            card["prompt"],
            "Your opening · " + a["answer"][:220],
            "Recognised terms · " + joined(a["hits"]),
            "Try this revision\n"
            + bullets(
                [m["tip"] for m in a["marks"] if not m["passed"]][:3]
                or [
                    "Check the details against your code and replace vague claims with observable results."
                ]
            ),
            "Follow-up · " + card["follow"],
        )
    if projects and asks(
        r"strongest|best project|which.*project|rank.*project|compare.*project|most relevant project"
    ):

        def evaluate_project(item):
            used = skills(item["description"] + " " + " ".join(item["bullets"]))
            hits = [t for t in r["matched"] if t in used]
            posted = [t for t in hits if t in r["requested"]]
            return (len(posted), len(hits)), item, hits

        rows = sorted(
            (evaluate_project(p) for p in projects), key=lambda x: x[0], reverse=True
        )
        score, winner, hits = rows[0]
        return "project:" + winner["name"], reply(
            "Project comparison · " + role,
            (
                "Start with " + winner["name"] + "."
                if hits
                else "I need more project-specific skill evidence to choose a lead example."
            ),
            "I prioritised skills named in the posting, then overall role overlap. Ties follow résumé order.",
            bullets(
                [
                    p["name"] + " · " + str(len(h)) + " role matches · " + joined(h)
                    for _, p, h in rows[:8]
                ]
            ),
            "Supporting line · " + next(iter(winner["bullets"]), winner["description"]),
            "Add evidence for " + primary + "\n" + lesson(primary)[1],
            "Rehearse this decision\nWhat did you personally implement, what alternative did you reject, and what test supports your choice?",
        )
    if project and asks("architecture|workflow|how.*work|stack|in detail"):
        stack = skills(project["description"] + " " + " ".join(project["bullets"]))

        def layer(name, tools):
            return (
                name
                + " · "
                + (", ".join(t for t in stack if t in tools) or "not specified")
            )

        return "project:" + project["name"], reply(
            project["name"] + " · Project walkthrough",
            bullets(project["bullets"]) or project["description"],
            "Evidence from this project\n"
            + bullets(
                [
                    layer(
                        "Interface",
                        [
                            "React",
                            "HTML",
                            "CSS",
                            "TypeScript",
                            "JavaScript",
                            "Tailwind",
                            "Angular",
                        ],
                    ),
                    layer(
                        "API",
                        ["REST", "FastAPI", "Node.js", "Express", "Flask", "Django"],
                    ),
                    layer(
                        "Data",
                        [
                            "PostgreSQL",
                            "SQL",
                            "MySQL",
                            "MongoDB",
                            "FAISS",
                            "Vector Search",
                        ],
                    ),
                    layer(
                        "Models and retrieval",
                        [
                            "Machine Learning",
                            "XGBoost",
                            "Sentence Embeddings",
                            "RAG",
                            "LangChain",
                            "SHAP",
                        ],
                    ),
                ]
            ),
            "Explain the workflow\nTrace one user action from input through validation and processing to the returned result. Confirm the actual order in your code.",
            (
                "Evaluation idea · Compare the top five retrieved items with human labels, then inspect one incorrect ranking."
                if "FAISS" in stack or "Vector Search" in stack
                else "Evaluation idea · Record the response to a valid request and one rejected input. Explain how the interface communicates the error."
            ),
            "Next experiment · " + lesson(primary)[1],
        )
    if projects and asks("rewrite.*project|improve.*project description"):
        return "bullet", reply(
            "Project edits · preserve your evidence",
            *[
                item["name"]
                + "\n"
                + bullets(
                    [b.rstrip(".") + "." for b in item["bullets"][:2]]
                    or [item["description"]]
                )
                + "\nAdd your own observation from a test of "
                + item["name"]
                + "."
                for item in projects[:5]
            ],
            "Use only measurements you can verify.",
        )
    comparison = next(
        (name for name in ROLES if name.lower() in q and name != role), None
    )
    if comparison and not asks("month|days|roadmap"):
        req = ROLES[comparison].split(",")
        absent = [x for x in req if x not in r["found"]]
        return "career", reply(
            "Compare · " + comparison,
            anchor,
            f"For {comparison}, {len(req)-len(absent)}/{len(req)} checklist items appear. Missing mentions: {joined(absent)}.",
            f"Portfolio exercise: {lesson((absent or req)[0])[1]}",
            "Create a new analysis with that target to track a separate plan.",
        )
    if asks("interview|mock|question|rapid fire") and not asks("days|months|weeks"):
        cards = r.get("cards", [])
        if cards:
            pool = [
                c
                for c in cards
                if (project and project["name"] in c["prompt"])
                or (topic and topic in c["prompt"])
            ] or cards
            if asks("company") or (r["company"] and r["company"].lower() in q):
                pool = [c for c in cards if c["mode"] == "Company"] or pool
            i = sum(t["intent"] == "interview" for t in r.get("chat", [])) % len(pool)
            c = pool[i]
            return "interview", reply(
                c["mode"] + " · practice prompt",
                c["prompt"],
                "Structure your answer\n1. Identify a constraint in your own work.\n2. Describe your decision and one alternative.\n3. Explain how you checked the result.",
                c["hint"],
                "Follow-up: " + c["follow"],
                "Use Practice for a scored attempt.",
            )
    if asks("bullet|rewrite|improve.*(resume|résumé|cv)|ats|edit my"):
        line = next(iter(project["bullets"] if project else r["evidence"]), None)
        return "bullet", reply(
            "Strengthen your résumé",
            (
                ("Source · " + line)
                if line
                else "Start with a project where you can describe your contribution."
            ),
            bullets(r["advice"][:3]),
            "Draft to complete\n"
            + (line or "Built [feature] with [technology].")
            + " Verified [specific behavior] on [actual test set], with [measured result].",
            "Only use numbers you can reproduce. Remove the bracketed sentence until you have evidence.",
        )
    if project:
        name = project["name"]
        tech = skills(" ".join(project["bullets"]))
        return "project:" + name, reply(
            name + " · " + project["description"],
            bullets(project["bullets"]) or "No supporting bullet was extracted.",
            "Tools mentioned · " + joined(tech),
            f"Next experiment\n{lesson(primary)[1]} Apply it to {name}. Save a before-and-after trace, including one case that failed.",
            "Interview prompt\nWhy did you choose "
            + (tech[0] if tech else "this architecture")
            + "? What trade-off would make you reconsider?",
        )
    if asks("my projects|which projects|list projects|worked on|what did i build"):
        return "projects", reply(
            "Your project inventory",
            "\n\n".join(
                p["name"] + " · " + p["description"] + "\n" + bullets(p["bullets"])
                for p in projects
            )
            or "\n".join(r["sections"].get("Projects", []))
            or "No project heading was recognised.",
            "Ask about a project by name for practice prompts and improvement ideas.",
        )
    for pattern, key in [
        ("certifi|courses", "Certifications"),
        ("internship|training program", "Training"),
        ("educat|degree|sgpa|college", "Education"),
        ("work experience", "Experience"),
    ]:
        if asks(pattern):
            return "evidence", reply(
                key + " · résumé evidence",
                bullets(r["sections"].get(key, []))
                or "No matching heading was extracted. Add a separate heading and reanalyse.",
                f"For your {role} application, connect the most relevant entry to a specific contribution in {base}. Explain the task, the tool you used and what you verified.",
            )
    if asks("today|daily task|next task|what next|progress|remaining|study now"):
        count = max(1, r["minutes"] // 45)
        return "today", reply(
            f'Your next {r["minutes"]} minutes · {role}',
            f'{len(done)}/{len(r["plan"])} tasks complete. {len(pending)} remain. '
            + ("Next focus: " + primary if pending else "Your plan is complete."),
            "\n\n".join(
                f'{i+1}. {t["task"]}\n{t.get("detail",lesson(t["topic"])[0])}\nEvidence: {t.get("proof",lesson(t["topic"])[2])}'
                for i, t in enumerate(pending[: 1 if r.get("version") == 3 else count])
            )
            or "Update your résumé with verified outcomes and run a fresh comparison.",
            pending[0].get("budget", "") if pending else "",
            *[
                f"Retry {name} after revisiting this concept. {lesson(name)[0]}"
                for name in r.get("work", {}).get("revisions", {}).values()
            ],
            f"Use {base} as the worked example. Update Roadmap when you finish. The next recommendation uses your progress.",
        )
    if asks("month|days|week|roadmap|placement|become|achieve|plan|career goal"):
        from .roadmap import make_plan

        length = (
            90
            if asks("90|three|3 month")
            else (
                60
                if asks("60|two|2 month")
                else 30 if asks("30|one month") else r.get("days", 60)
            )
        )
        plan = make_plan(
            list(
                dict.fromkeys(
                    t["topic"]
                    for t in r["plan"]
                    if t["topic"] not in ["Portfolio", "Capstone"]
                )
            )
            or [first],
            r["minutes"],
            length,
            base,
        )
        outline = [
            f'Week {t["week"]} · {t["topic"]} — {t["task"]}'
            for t in plan
            if t["label"] in ["Build", "Extend"]
        ]
        return "plan", reply(
            f"{length}-day plan · {role}",
            anchor,
            f'Work on {base} for {r["minutes"]} minutes on each study day. Allow two days per week for catch-up and review.',
            bullets(outline),
            "Last few days · Record a 90-second demo, rehearse a technical failure case and revise one résumé bullet. This preview does not overwrite your saved roadmap.",
        )
    if asks("job match|posting|job description|company") or (
        r["company"] and r["company"].lower() in q
    ):
        found = [x for x in r["requested"] if x in r["found"]]
        missing = [x for x in r["requested"] if x not in found]
        return "job", reply(
            (r["company"] or "Target job") + " · posting review",
            (
                f'{r["jobScore"]}% · {len(found)} of {len(r["requested"])} requirements mentioned.'
                if r["requested"]
                else "No recognised posting skills. Paste a job description in a new analysis."
            ),
            "Evidence · " + joined(found),
            "Missing mentions · " + joined(missing),
            f"For your application, prepare a short walkthrough of {base} and show how you tested {(found or [first])[0]}. Verify the actual employer requirements independently. I have no live hiring data.",
        )
    if asks("score|rating|percent|why.*match"):
        return "score", reply(
            "How the report was calculated",
            anchor,
            f'{r["coverage"]}% skill coverage · Unique skills from the posting and role have equal weight.',
            f'{r["readiness"]}% document checks · '
            + joined([c[0] for c in r["checks"] if c[1]])
            + ".",
            bullets(r["advice"]),
            "These text checks do not measure hiring probability.",
        )
    if asks("gaps?|missing|weak|lack|need to learn"):
        return "gap", reply(
            "Skill priorities · " + role,
            anchor,
            "Missing mentions · " + joined(r["gaps"]),
            *r.get("related", {}).values(),
            bullets([s + " — " + lesson(s)[1] for s in r["gaps"][:5]]),
            r["project"],
        )
    if topic:
        concept, lab, proof, quiz, *_ = lesson(topic)
        evidence = next(
            (
                l
                for lines in r["sections"].values()
                for l in lines
                if topic.lower() in l.lower()
            ),
            None,
        )
        return "skill:" + topic, reply(
            topic + " · guided lesson",
            concept,
            (
                ("Résumé evidence · " + evidence)
                if evidence
                else "I could not locate a direct supporting sentence. Verify your experience before listing this skill."
            ),
            f"Practice on {base}\n{lab}",
            "Acceptance check\n" + proof,
            "Try answering this\n" + quiz,
            RESOURCES.get(topic, ""),
        )
    if asks("project|portfolio|build|idea"):
        return "project", reply(
            "Portfolio brief",
            r["project"],
            "Acceptance criteria",
            bullets([lesson(x)[2] for x in (r["gaps"] or r["matched"])[:3]]),
            "Record the architecture, two test cases and a decision you would revisit. Add a short demo with reproducible setup instructions.",
        )
    if asks("best|career|role|recommend|suit|predict"):
        return "career", reply(
            "Career options",
            anchor,
            bullets(
                [
                    d["name"] + " · " + joined(d["signals"][:5])
                    for d in r.get("directions", []) or r["families"]
                ]
            ),
            "Compare a target by asking “Compare Data Analyst”. The model ranks related work, not interview success.",
        )
    return "summary", reply(
        "Your current profile",
        anchor,
        "Recognised skills · " + joined(r["found"]),
        r["project"],
        "I can explain an extracted project, compare a role, outline a 90-day plan or walk through a skill. Try “What should I study today?”",
    )
