"""Fictional workspace. No guest records, cookies or file uploads."""

from functools import lru_cache
from datetime import date
from copy import deepcopy
from pathlib import Path
from .analysis import analyze
from .interview import questions


@lru_cache(maxsize=1)
def base():
    text = Path(__file__).with_name("demo.txt").read_text(encoding="utf-8")
    r = analyze(
        text, "Full Stack Developer", "", "React, Docker, TypeScript, SQL, Git", 45, 60
    )
    return dict(
        **r,
        id="demo",
        cards=questions(r),
        done={},
        chat=[],
        work=dict(evidence={}, attempts=[], revisions={})
    )


def workspace():
    return dict(deepcopy(base()), created=date.today().isoformat())
