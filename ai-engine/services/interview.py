"""Transparent interview rubric. Topic checks are signals, not fact verification."""

import re
from .roadmap import lesson
from .parser import skills

CONCEPTS = {
    "Docker": [
        "image",
        "container",
        "dockerfile",
        "port",
        "volume",
        "docker compose",
        "health check",
        "layer",
    ],
    "Kubernetes": [
        "pod",
        "deployment",
        "service",
        "replica",
        "kubectl",
        "selector",
        "cluster",
    ],
    "REST": [
        "http",
        "status",
        "get",
        "post",
        "endpoint",
        "resource",
        "json",
        "request",
    ],
    "FastAPI": ["request", "route", "pydantic", "validation", "response", "async"],
    "JavaScript": ["function", "promise", "event loop", "callback", "async"],
    "Git": ["commit", "branch", "merge", "conflict", "rebase"],
    "Node.js": ["event loop", "request", "middleware", "callback", "server"],
    "MongoDB": ["document", "collection", "index", "query", "schema"],
    "Machine Learning": [
        "model",
        "features",
        "validation",
        "precision",
        "recall",
        "training",
    ],
    "React": ["state", "component", "prop", "hook", "render", "effect"],
    "SQL": ["query", "join", "index", "table", "row", "transaction"],
    "Python": ["function", "exception", "list", "dictionary", "module", "class"],
    "Testing": ["fixture", "assert", "boundary", "integration", "expected", "unit"],
    "TypeScript": ["interface", "type", "union", "guard", "compiler"],
}


def questions(r):
    base = r.get("base", "your project")
    company = r["company"] or "your target company"
    cards = []

    def add(mode, q, terms, hint, follow, kind="case"):
        cards.append(
            dict(mode=mode, prompt=q, terms=terms, hint=hint, follow=follow, kind=kind)
        )

    topics = list(dict.fromkeys(r["gaps"] + r["matched"]))
    for t in topics[:5]:
        concept, lab, proof, *_ = lesson(t)
        add(
            "Technical",
            f'How would you apply {t} to a {r["role"]} project? Describe a failure case.',
            [t, *CONCEPTS.get(t, [])],
            f"{concept} {lab} {proof}",
            f"Which test would catch the same {t} issue next time?",
            "technical",
        )
    for item in r.get("portfolio", [])[:10]:
        tech = skills(" ".join(item["bullets"]))
        tool = tech[0] if tech else "your main design"
        add(
            "Résumé",
            f'In {item["name"]}, why did you choose {tool}? What would you change?',
            [item["name"], *tech],
            "Use this evidence: "
            + next(iter(item["bullets"]), item["description"])
            + " Explain one alternative and a measured trade-off.",
            "Which part did you personally deliver?",
        )
    add(
        "Project",
        f"Walk me through a design decision in {base}. What broke and how did you recover?",
        [base, *r["matched"]],
        "Trace one user action through the system. Explain the failure, fix and verification.",
        "How did you isolate the cause?",
    )
    add(
        "Behavioural",
        "Describe a time you changed direction after feedback. What was the outcome?",
        ["feedback", "change", "team", "review", "revised"],
        "Name the original decision, what you heard, how you changed it and the result.",
        "What would you do differently today?",
    )
    add(
        "HR",
        f'Why are you interested in a {r["role"]} role?',
        [r["role"], "role", "interest", "career", "motivation", *r["matched"]],
        "Connect one strength to a project and explain the contribution you want to make.",
        "Which skill are you working on now?",
    )
    add(
        "Company",
        f"For {company}, which product problem would you tackle first? How would you measure success?",
        [company, "product", "user", "customer", "metric", *r["requested"]],
        "Choose a real product, identify a user problem and propose a measurable experiment. Confirm the product facts independently.",
        "Which counter-metric could reveal a side effect?",
    )
    for t in topics[:3]:
        add(
            "Rapid fire",
            f"Explain {t} in one sentence with an example.",
            [t, *CONCEPTS.get(t, [])],
            lesson(t)[0],
            f"Give one limitation of {t}.",
            "rapid",
        )
    return cards


def evaluate(card, answer):
    text = answer.lower()

    def cue(pattern):
        return bool(re.search(pattern, text))

    hits = list(
        dict.fromkeys(
            term
            for term in card["terms"]
            if re.search(r"(?<!\w)" + re.escape(term.lower()) + r"s?(?!\w)", text)
        )
    )
    technical = card["kind"] == "technical"
    rapid = card["kind"] == "rapid"
    relevant = bool(hits) and (
        not technical or card["terms"][0] in hits or len(hits) >= 2
    )
    fail = cue(
        "fail|error|mismatch|crash|unreachable|refused|incorrect|wrong|invalid|timeout|could not|couldn.t|broke|missing|unavailable"
    )
    fix = cue(
        r"\b(?:fix|resolv|correct|chang|recover|repair|adjust|rebuil|instead|reconfigur|restart|replac|remap|updat|handl|validat|reject|retried)"
    )
    action = cue(
        r"\b(build|built|create|wrote|write|implemented|configured|configure|deploy|tested|run|ran|designed|measure|choose|chose|changed|improved|used?|developed)\w*"
    )
    verify = cue(
        r"\b(?:verif|test|log|check|monitor|measur|benchmark|result|reduced|increased|learned|feedback)"
    )
    criteria = [
        (
            "Question relevance",
            25,
            relevant,
            "Address the question directly. Discuss "
            + ", ".join(card["terms"][:3])
            + ".",
        ),
        (
            "Concept evidence",
            25,
            len(hits) >= min(2, len(card["terms"])) and len(text.split()) >= 10,
            "Explain how a named concept works, with another related detail.",
        ),
        (
            "Application",
            20,
            action or (rapid and "example" in text),
            "Describe a concrete implementation or your own action.",
        ),
        (
            "Failure and fix" if technical else "Reasoning",
            15,
            (
                (fail and fix)
                if technical
                else cue(
                    "because|trade.off|instead|reason|so that|example|therefore|improv|learnt|result|for instance"
                )
            ),
            (
                "Include both a specific failure and a fix."
                if technical
                else "Explain why the decision mattered."
            ),
        ),
        (
            "Verification" if not rapid else "Brevity",
            10,
            verify if not rapid else len(text.split()) <= 45,
            (
                "Describe a test or observable outcome."
                if not rapid
                else "Keep the answer under 45 words."
            ),
        ),
        (
            "Structure",
            5,
            len(text.split()) >= 9
            and (rapid or len(re.split(r"[.!?]\s+|\n", answer)) >= 2),
            "Use complete sentences and a clear sequence.",
        ),
    ]
    marks = [
        dict(name=n, weight=w, passed=bool(ok and relevant), tip=tip)
        for n, w, ok, tip in criteria
    ]
    return dict(
        score=sum(c["weight"] for c in marks if c["passed"]),
        marks=marks,
        hits=hits,
        feedback=(
            "Off topic. Answer the specific prompt before adding numbers."
            if not relevant
            else next(
                (c["tip"] for c in marks if not c["passed"]),
                "All writing cues present. Check the technical details against your actual implementation.",
            )
        ),
    )
