from .catalog import ROLES
from .model import rank

FAMILIES = [
    "Web & interface design",
    "Web & interface design",
    "Software & QA",
    "Software & QA",
    "Data science",
    "Data science",
    "Data science",
    "Data engineering",
    "IT infrastructure",
    "Software & QA",
    "Web & interface design",
    "Information security",
    "Software & QA",
    "Software & QA",
    "Data science",
    "Software & QA",
    "IT infrastructure",
    "Software & QA",
]
FAMILY = dict(zip(ROLES, FAMILIES))


def recommendations(found, parts, text):
    # Separate skill overlap from the classifier's small tie-breaking contribution.
    content = " ".join(
        line
        for k in ["Summary", "Experience", "Projects", "Training"]
        for line in parts.get(k, [])
    )
    families = rank(content or text)
    bonus = {f["name"]: 3 - i for i, f in enumerate(families)}
    roles = []
    for name, profile in ROLES.items():
        skills = profile.split(",")
        hits = [s for s in skills if s in found]
        if len(hits) < 2:
            continue
        coverage = len(hits) / len(skills)
        roles.append(
            dict(
                name=name,
                signals=hits,
                coverage=round(100 * coverage),
                family=FAMILY[name],
                score=coverage * 90 + bonus.get(FAMILY[name], 0) * 10 / 3,
            )
        )
    return sorted(roles, key=lambda x: -x["score"])[:4], families
