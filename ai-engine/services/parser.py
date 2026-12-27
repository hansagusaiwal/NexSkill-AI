"""Extract sections and grouped projects while preserving unknown details."""

import re, unicodedata
from .catalog import SKILLS, ALIASES

HEADINGS = {
    "Education": "education|academic background|academic qualifications|academics|qualifications",
    "Experience": "experience|work experience|professional experience|employment|internships|work history",
    "Training": "training programs|training|internships and training|virtual internships",
    "Certifications": "certifications|certifications and programs|certificates|courses|certifications and courses",
    "Projects": "projects|academic projects|project experience|selected projects|personal projects|key projects",
    "Skills": "skills|technical skills|core competencies|technical expertise|technologies",
    "Summary": "summary|professional summary|objective|profile|career objective",
    "Achievements": "awards|achievements|honors|publications|positions of responsibility",
}


def key(s):
    return re.sub("[^a-z]", "", s.lower().replace("&", "and"))


LOOKUP = {
    key(label): name for name, labels in HEADINGS.items() for label in labels.split("|")
}


def clean(text):
    text = unicodedata.normalize("NFKC", text).replace("\r", "")
    text = re.sub(r"(?<=[a-z])-\n(?=[a-z])", "", text)
    for term in [
        "FAISS",
        "Frontend",
        "Tools",
        "Full Stack",
        "Women",
        "TypeScript",
        "FastAPI",
        "XGBoost",
        "LangChain",
        "React.js",
        "Node.js",
    ]:
        text = re.sub(
            r"(?<!\w)" + r"[ \t]*".join(map(re.escape, term)) + r"(?!\w)", term, text
        )
    text = re.sub(
        r"(?<=[a-z])(?=20\d\d\b|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* 20\d\d)",
        " ",
        text,
    )
    return text


def sections(text):
    parts = {}
    current = None
    for raw in text.splitlines():
        line = " ".join(raw.split())
        if not line:
            continue
        heading, _, rest = line.partition(":")
        match = LOOKUP.get(key(heading)) if len(heading) < 52 else None
        if match:
            current = match
            line = rest.strip()
        if not line or not current:
            continue
        dest = parts.setdefault(current, [])
        if (
            dest
            and current != "Skills"
            and not line.startswith(("•", "-", "▪"))
            and (line[0].islower() or dest[-1].endswith(","))
        ):
            dest[-1] += " " + line
        else:
            dest.append(line)
    return parts


def projects(parts):
    results = []
    for line in parts.get("Projects", []):
        title = re.sub("github link", "", line, flags=re.I).strip()
        if not title:
            continue
        chunks = re.split(r"\s+[–—|-]\s+|:\s+", title, 1)
        if not line.startswith(("•", "-", "▪")) and (
            len(chunks) > 1 or (len(title) < 72 and not title.endswith("."))
        ):
            results.append(
                dict(
                    name=chunks[0][:95],
                    description=chunks[-1] if len(chunks) > 1 else "",
                    bullets=[],
                )
            )
        else:
            if not results:
                results.append(dict(name="Project work", description="", bullets=[]))
            results[-1]["bullets"].append(title.lstrip("•-▪ "))
    return results


def skills(text):
    result = []
    for skill in SKILLS:
        for alias in [skill, *ALIASES.get(skill, [])]:
            flags = 0 if alias in ["Go", "RAG"] else re.I
            pattern = r"(?<![\w+#.])" + re.escape(alias) + r"(?![\w+#])"
            hits = list(re.finditer(pattern, text, flags))
            if any(
                not re.search(
                    r"(?:no|without|not familiar with|no experience (?:in|with))\s*$",
                    text[max(0, m.start() - 28) : m.start()],
                    re.I,
                )
                for m in hits
            ):
                result.append(skill)
                break
    return result
