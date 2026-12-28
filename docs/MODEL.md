# Career-family classifier

## Training set and attribution

This product includes information from the O*NET 30.0 Database by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). O*NET® is a trademark of USDOL/ETA. USDOL/ETA has not approved, endorsed, or tested these modifications.

[Original task statements](https://www.onetcenter.org/dl_files/database/db_30_0_text/Task%20Statements.txt) · [License](https://www.onetcenter.org/license_db.html)

The included CSV selects 24 computer and statistical occupations, preserves SOC codes, task IDs and task text, removes exact case/whitespace duplicates, drops survey metadata and groups the tasks into six custom families. The exact mapping is in training/train.py. No private résumés were used to train the model. These are US occupational descriptions. They may reflect different terminology from student résumés in India.

## Evaluation

The model combines character TF-IDF (3–4 characters inside padded words) with word TF-IDF (weight 0.5), followed by class-balanced logistic regression. Five stratified folds use shuffling and seed 42. Each fold fits its own vocabulary.

| Development comparison | Tasks | Accuracy | Macro F1 |
| --- | ---: | ---: | ---: |
| 3.0 character model | 376 | 69.41% | 0.703 |
| Character baseline on expanded corpus | 503 | 67.20% | 0.670 |
| 3.1 combined features | 503 | 68.19% | 0.684 |

Compare the last two rows to isolate the feature change. The first row uses a different dataset. Several configurations were compared on the same folds. This is an exploratory estimate without an independent test set. It measures classification of occupational tasks. Résumé accuracy and hiring outcomes have not been measured. The exported JSON runs without scikit-learn. See ai-engine/models/evaluation.json and v3-evaluation.json.

## Interpreting a report

- Role suggestions combine checklist coverage (up to 90 points) with the predicted family rank (up to 10). A role needs at least two detected skills. Skill detection uses aliases and text patterns. Check negations, context and experience yourself.
- Coverage uses the union of target and posting skills. Job match uses recognised posting skills alone. Six equally weighted document checks look for email, education, skills, projects or experience, action verbs and numeric evidence. Layout and recruiter decisions are outside this assessment.
- The mentor retrieves details from the selected report and uses local response templates and recent chat context. Company advice uses the supplied name and posting. There is no live employer research.
- The interview rubric checks prompt relevance and writing cues, including failure details where requested. It cannot validate claims or code. Quiz answers are available to the client for self-study. Work samples are self-reported.

## Retrain optionally

From ai-engine, in PowerShell, use a separate environment. The shipped model was trained with Python 3.12 and scikit-learn 1.8.0.

```powershell
py -3.12 -m venv .train
.\.train\Scripts\python.exe -m pip install -r training\requirements.txt
.\.train\Scripts\python.exe training\train.py
```

To regenerate data/tasks.csv from the original O*NET TSV, append its quoted local file path to the last command. The script replaces models/roles.json and models/evaluation.json and checks exported scores against scikit-learn. Restart the server to load updated weights. User reports and chats are never read by the training script.
