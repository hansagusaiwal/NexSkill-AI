"""Run from ai-engine. Cross-validate on task descriptions, then refit for distribution."""

import csv, json, re, sys
from pathlib import Path
import sklearn
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline, FeatureUnion
from sklearn.model_selection import cross_val_predict, StratifiedKFold
from sklearn.metrics import classification_report, confusion_matrix

groups = {
    "Web & interface design": "1254.00 1299.01 1255.00",
    "Software & QA": "1251.00 1252.00 1253.00 1211.00",
    "Data science": "2051.00 2051.01 2041.00 2041.01 2031.00",
    "Data engineering": "1242.00 1243.00 1243.01 2051.02",
    "IT infrastructure": "1231.00 1241.00 1244.00 1241.01 1232.00",
    "Information security": "1212.00 1299.05 1299.06",
}
# With an optional O*NET Task Statements TSV, regenerate the selected dataset.
if len(sys.argv) > 1:
    labels = {"15-" + c: k for k, v in groups.items() for c in v.split()}
    seen = set()
    with open(sys.argv[1], encoding="utf-8-sig") as source, open(
        "data/tasks.csv", "w", newline="", encoding="utf8"
    ) as out:
        writer = csv.writer(out)
        writer.writerow(["soc", "task_id", "text", "family"])
        for row in csv.reader(source, delimiter="\t"):
            code, i, t = row[:3]
            key = " ".join(t.lower().split())
            if code in labels and key not in seen:
                writer.writerow([code, i, t, labels[code]])
                seen.add(key)
with open("data/tasks.csv", encoding="utf8") as f:
    rows = list(csv.DictReader(f))
x = [r["text"] for r in rows]
y = [r["family"] for r in rows]
chars = TfidfVectorizer(
    analyzer="char_wb", ngram_range=(3, 4), min_df=2, sublinear_tf=True
)
words = TfidfVectorizer(stop_words="english", min_df=2, sublinear_tf=True)
vec = FeatureUnion(
    [("chars", chars), ("words", words)], transformer_weights={"words": 0.5}
)
clf = LogisticRegression(C=5, class_weight="balanced", max_iter=500)
pipe = make_pipeline(vec, clf)
pred = cross_val_predict(
    pipe, x, y, cv=StratifiedKFold(5, shuffle=True, random_state=42)
)
print(classification_report(y, pred))
pipe.fit(x, y)
report = dict(
    examples=len(x),
    sklearn=sklearn.__version__,
    classes=list(clf.classes_),
    metrics=classification_report(y, pred, output_dict=True),
    confusion_matrix=confusion_matrix(y, pred).tolist(),
)
Path("models/evaluation.json").write_text(json.dumps(report, indent=2))


# Export the fitted transform and linear coefficients as data, no pickle loader needed.
def export(vector, offset, scale):
    return {
        w: [idf, *(scale * clf.coef_[:, offset + i])]
        for i, (w, idf) in enumerate(zip(vector.get_feature_names_out(), vector.idf_))
    }


weights = dict(
    labels=list(clf.classes_),
    bias=clf.intercept_.tolist(),
    features=export(chars, 0, 1),
    words=export(words, len(chars.vocabulary_), 0.5),
)
Path("models/roles.json").write_text(json.dumps(weights))

# Check that light-weight inference gives the same scores as the trained pipeline.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services.model import rank

checked = 0
for text, scores in zip(x, pipe.decision_function(x)):
    results = rank(text)
    if not results:
        continue
    expected = dict(zip(clf.classes_, scores))
    for item in results:
        assert abs(expected[item["name"]] - item["score"]) < 1e-8
    assert results[0]["name"] == max(expected, key=expected.get)
    checked += 1
print(f"Export parity: {checked} non-abstained examples")
