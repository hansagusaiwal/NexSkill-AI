"""Match scikit-learn's char_wb TF-IDF transform using only the standard library."""

from collections import Counter
from pathlib import Path
import json, math

MODEL = json.loads((Path(__file__).parents[1] / "models/roles.json").read_text())


def grams(word):
    padded = " " + word + " "
    for n in (3, 4):
        for pos in range(max(1, len(padded) - n + 1)):
            yield padded[pos : pos + n]
        if len(padded) <= n:
            break


def rank(text):
    words = text.lower().split()
    features = MODEL["features"]
    counts = Counter(g for word in words for g in grams(word) if g in features)
    if len(counts) < 6:
        return []
    values = {g: (1 + math.log(c)) * features[g][0] for g, c in counts.items()}
    norm = math.sqrt(sum(x * x for x in values.values()))
    results = []
    for i, name in enumerate(MODEL["labels"]):
        terms = {g: v / norm * features[g][i + 1] for g, v in values.items()}
        scores = {
            w: sum(terms.get(g, 0) for g in grams(w))
            for w in set(words)
            if len(w) > 3 and "@" not in w
        }
        signals = sorted(
            (w for w in scores if scores[w] > 0), key=lambda w: (-scores[w], w)
        )[:4]
        results.append(
            dict(
                name=name, score=MODEL["bias"][i] + sum(terms.values()), signals=signals
            )
        )
    return sorted(results, key=lambda x: -x["score"])[:3]
