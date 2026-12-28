"""Match scikit-learn's word and character TF-IDF transform using only the standard library."""

from collections import Counter
from pathlib import Path
import json, math, re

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
    vocab = MODEL["words"]
    tokens = Counter(t for t in re.findall(r"\b\w\w+\b", text.lower()) if t in vocab)
    word_values = {t: (1 + math.log(c)) * vocab[t][0] for t, c in tokens.items()}
    length = math.sqrt(sum(v * v for v in word_values.values())) or 1
    results = []
    for i, name in enumerate(MODEL["labels"]):
        terms = {g: v / norm * features[g][i + 1] for g, v in values.items()}
        extra = {t: v / length * vocab[t][i + 1] for t, v in word_values.items()}
        scores = {
            w: extra.get(w, 0) + sum(terms.get(g, 0) for g in grams(w))
            for w in set(words)
            if len(w) > 3 and "@" not in w
        }
        signals = sorted(
            (w for w in scores if scores[w] > 0), key=lambda w: (-scores[w], w)
        )[:4]
        results.append(
            dict(
                name=name,
                score=MODEL["bias"][i] + sum(terms.values()) + sum(extra.values()),
                signals=signals,
            )
        )
    return sorted(results, key=lambda x: -x["score"])[:3]
