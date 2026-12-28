"""Local text extraction, evidence checks and a goal-specific study plan."""

import os, re, sys, subprocess
from pathlib import Path
from urllib.parse import quote_plus

from .catalog import EXERCISES, ROLES, SKILLS, ALIASES, RESOURCES, BRIEFS
from .parser import clean, skills, sections, projects
from .careers import recommendations
from .roadmap import make_plan


def read_resume(file):
    data = file.read()
    if len(data) > 4 * 1024**2:
        raise ValueError("Choose a file under 4 MB.")
    if file.filename.lower().endswith(".txt"):
        return data.decode("utf-8-sig", errors="replace")
    if not file.filename.lower().endswith(".pdf") or not data.startswith(b"%PDF-"):
        raise ValueError("Upload a text PDF or UTF-8 TXT file.")
    try:
        import pypdf

        safe_env = {
            k: os.environ[k]
            for k in (
                "PATH",
                "SystemRoot",
                "WINDIR",
                "LANG",
                "LD_LIBRARY_PATH",
                "PYTHONPATH",
                "TEMP",
                "TMP",
            )
            if k in os.environ
        }
        safe_env["PYTHONPATH"] = str(Path(pypdf.__file__).resolve().parents[1])
        result = subprocess.run(
            [sys.executable, str(Path(__file__).with_name("pdf_worker.py"))],
            input=data,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            env=safe_env,
            timeout=10,
            check=True,
        )
        return result.stdout.decode("utf-8")
    except Exception:
        raise ValueError(
            "Choose an unlocked PDF of up to 12 pages, or paste the text."
        ) from None


def analyze(text, role, company, jd, minutes, days=60):
    if days not in (30, 60, 90):
        raise ValueError("Choose a 30, 60 or 90 day plan.")
    if role not in ROLES:
        raise ValueError("Select a target role.")
    if not 50 <= len(text.strip()) <= 60000 or len(re.findall(r"[a-zA-Z]", text)) < 30:
        raise ValueError(
            "Use 50–60,000 characters of readable English text. Scans need OCR first."
        )
    text = clean(text)
    lines = [l.strip(" •\t-") for l in text.splitlines() if l.strip()]
    parts = sections(text)
    portfolio = projects(parts)
    found = skills(text)
    directions, families = recommendations(found, parts, text)
    related = {}
    if re.search(r"\bAPIs?\b", text, re.I) and "REST" not in found:
        related["REST"] = (
            "API experience is mentioned. Confirm resource design, HTTP methods and status codes before claiming REST."
        )
    if "Android" in found and "Kotlin" not in found:
        related["Kotlin"] = (
            "Android experience is listed. The programming language is unclear."
        )
    required = ROLES[role].split(",")
    requested = skills(jd)
    # Job skills first, then the base role. Each skill counts once.
    targets = list(dict.fromkeys(requested + required))
    matched = [s for s in targets if s in found]
    gaps = [s for s in targets if s not in found]
    coverage = round(100 * len(matched) / len(targets))
    evidence = [
        l[:220]
        for l in lines
        if re.search(
            r"\b(built|created|led|developed|improved|designed|reduced|implemented|managed|analy[sz]ed|automated|tested)\b",
            l,
            re.I,
        )
    ]
    quantified = any(re.search(r"\b\d{1,3}\b", l) for l in evidence)
    checks = [
        (
            "Email address",
            bool(re.search(r"\S+@\S+\.\w+", text)),
            "Add a professional contact email.",
        ),
        (
            "Education section",
            "Education" in parts,
            "Add an Education heading and your qualification.",
        ),
        ("Skills section", "Skills" in parts, "List tools you have used under Skills."),
        (
            "Project or work section",
            bool({"Experience", "Projects"} & parts.keys()),
            "Add a Projects or Experience section with your responsibilities.",
        ),
        (
            "Action verbs",
            bool(evidence),
            "Start a bullet with what you built, tested or improved.",
        ),
        (
            "Measured outcome",
            quantified,
            "Add a real count, time saving or other measured result to a project bullet.",
        ),
    ]
    readiness = round(100 * sum(c[1] for c in checks) / len(checks))
    advice = [c[2] for c in checks if not c[1]]
    if gaps:
        advice.append(
            f"Add evidence of {gaps[0]} after using it in a project. Avoid listing unpracticed tools."
        )
    if not re.search("github|gitlab|bitbucket|demo link", text, re.I):
        advice.append("Include a working demo or repository link for one project.")
    advice.append(
        "Explain a technical choice and its trade-off in your strongest project."
    )
    focus = gaps or matched
    topics = sorted(
        focus, key=lambda t: {"REST": -3, "Docker": -2, "Kubernetes": -1}.get(t, 0)
    )
    if "Kubernetes" in topics and "Docker" not in found and "Docker" not in topics:
        topics.insert(0, "Docker")

    def relevance(item):
        used = set(skills(item["description"] + " " + " ".join(item["bullets"])))
        return len(used.intersection(requested)), len(used.intersection(matched))

    base = max(portfolio, key=relevance)["name"] if portfolio else "a portfolio app"
    brief = (
        (
            f"Extend {base} with "
            + ", ".join(topics[:3])
            + ". Include a repeatable test, a failure log and a setup guide."
        )
        if portfolio
        else BRIEFS[role]
    )
    summary = f"{len(matched)} of {len(targets)} skills appear for {role}. "
    summary += (
        "Build evidence for " + ", ".join(topics[:3]) + "."
        if gaps
        else "Demonstrate these skills in one reproducible project."
    )
    if portfolio:
        summary += f" Use {base} as your case study."
    return dict(
        version=3,
        days=days,
        portfolio=portfolio,
        related={k: v for k, v in related.items() if k in gaps},
        directions=directions,
        summary=summary,
        base=base,
        role=role,
        company=company,
        minutes=minutes,
        found=found,
        matched=matched,
        gaps=gaps,
        coverage=coverage,
        requested=requested,
        jobScore=(
            round(100 * len(set(found) & set(requested)) / len(requested), 1)
            if requested
            else None
        ),
        jobGiven=bool(jd),
        sections=parts,
        checks=checks,
        readiness=readiness,
        advice=advice,
        evidence=evidence[:3],
        families=families,
        plan=make_plan(topics, minutes, days, base),
        project=brief,
    )
