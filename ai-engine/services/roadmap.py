"""Paced lesson plans with a short knowledge check and a practical artifact."""

from .catalog import EXERCISES, RESOURCES
from urllib.parse import quote_plus

# Concept, assignment, observable outcome, question, answer, two distractors
LABS = {
    "REST": (
        "A resource has a URL. HTTP methods describe the action. A response status and JSON body tell clients what happened.",
        "Design GET /api/projects?page=1. Return a list and total count. Reject a negative page.",
        "Save sample JSON and tests for HTTP 200 and 400.",
        "Which method should retrieve a list without changing it?",
        "GET",
        "DELETE",
        "POST",
    ),
    "Docker": (
        "An image packages files and dependencies. A container runs that image. Publishing a port forwards traffic to the process inside.",
        "Write a Dockerfile, exclude secrets and build a local image. Run it on a loopback-only host port and request its health URL.",
        "Show the build command, a healthy response and logs after a deliberate port mismatch.",
        "Which file normally describes how to build an image?",
        "Dockerfile",
        "package-lock.json",
        "README.md",
    ),
    "Kubernetes": (
        "A Pod groups containers. A Deployment reconciles replicas. A Service uses selectors to reach ready Pods.",
        "Use a local cluster. Deploy two replicas, expose a ClusterIP Service and check the endpoints. Delete one demo Pod and watch it recover.",
        "Record ready replicas before and after deletion. Explain which controller restored them.",
        "Which object declares the desired number of replicas?",
        "Deployment",
        "Service",
        "ConfigMap",
    ),
    "Testing": (
        "A focused test arranges data, acts on one behavior and asserts an observable outcome.",
        "Test one valid and one invalid input with repeatable fixtures. Introduce a small defect and verify the test catches it.",
        "Show a failing assertion and a passing run after the fix.",
        "Which step compares the observed result with the expected value?",
        "Assert",
        "Arrange",
        "Import",
    ),
    "Git": (
        "A branch is a movable reference to a commit. Small commits make changes reviewable.",
        "Create two branches in a practice repository and resolve a conflict.",
        "Record a clean status and explain the merged change.",
        "What records staged changes locally?",
        "git commit",
        "git fetch",
        "git status",
    ),
    "SQL": (
        "Keys connect records. Joins can multiply rows when a key appears several times.",
        "Join two tables and count records by category, including categories with no matches.",
        "Check the row counts against a five-row fixture.",
        "Which join keeps unmatched rows from the left table?",
        "LEFT JOIN",
        "INNER JOIN",
        "CROSS JOIN",
    ),
    "TypeScript": (
        "Types make the shape of data explicit. A runtime check is still needed for untrusted input.",
        "Define the report interface and handle missing optional fields.",
        "Show a compile error and a working guard.",
        "What checks an unknown value while the program runs?",
        "Runtime validation",
        "A type alias alone",
        "A comment",
    ),
    "React": (
        "State belongs to the component that owns the changing data. Props pass values down.",
        "Make a filter component with an empty state and a reset action.",
        "Demonstrate empty, filtered and reset states.",
        "Which hook stores local component state?",
        "useState",
        "useRef only",
        "useEffect",
    ),
    "CI/CD": (
        "Continuous integration verifies changes before release. Delivery adds a repeatable release step.",
        "Create a pipeline that builds and tests a practice branch before publishing.",
        "Demonstrate a failed test blocking the release.",
        "Which step should gate a release?",
        "Passing automated checks",
        "Renaming the branch",
        "Changing a screenshot",
    ),
    "Python": (
        "Small functions with explicit inputs make scripts easy to test.",
        "Read a CSV, validate it and report invalid rows.",
        "Test missing fields and an empty file.",
        "Which block catches a specific exception?",
        "except",
        "finally",
        "else",
    ),
    "Portfolio": (
        "A portfolio case study connects a real problem to a decision and observable evidence.",
        "Write a short case study including a diagram, your contribution and a limitation.",
        "Add a reproducible demo and a verified outcome.",
        "Which claim is easiest to verify?",
        "A result with a reproducible test",
        "An unsupported percentage",
        "A technology list",
    ),
    "Interview": (
        "Use a specific constraint, explain your decision and close with a verifiable result.",
        "Record a 90-second project explanation. Compare it with a second take after feedback.",
        "Save the question, first answer, critique and revision.",
        "What makes a technical answer specific?",
        "A decision and its trade-off",
        "A longer introduction",
        "More buzzwords",
    ),
    "Capstone": (
        "An end-to-end project should have one user journey and a testable success condition.",
        "Combine the earlier tasks, add setup instructions and ask a peer to reproduce the result.",
        "Save an artifact and record what the reviewer could reproduce.",
        "What is the strongest completion evidence?",
        "A reproducible acceptance test",
        "A ticked box",
        "Time spent alone",
    ),
}
RESOURCES.update(
    {
        "REST": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "Kubernetes": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
        "CI/CD": "https://docs.github.com/en/actions",
        "Portfolio": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
        "Capstone": "https://skills.github.com/",
        "Interview": "https://www.careeronestop.org/JobSearch/Interview/interview-tips.aspx",
    }
)


def lesson(topic):
    example = EXERCISES.get(
        topic, f"Implement one small feature using {topic} and compare two approaches."
    )
    return LABS.get(
        topic,
        (
            f"Identify the inputs, outputs and one failure condition for {topic}. Trace a worked example from its documentation.",
            example,
            f"Use a repeatable example to demonstrate {topic} and explain a limitation.",
            f"How should you verify this {topic} exercise?",
            "Reproduce the expected output on a second input",
            "Copy a solution without running it",
            "Record study time only",
        ),
    )


def make_plan(topics, minutes, days, project):
    # Reserve two review weeks. Longer plans revisit earlier work at greater depth.
    weeks = days // 7
    targets = list(dict.fromkeys(topics))
    reserve = 1 if weeks == 4 else 2
    order = targets[: weeks - reserve]
    while len(order) < weeks - reserve:
        order.append(targets[len(order) % len(targets)])
    order += ["Portfolio", "Capstone"][-reserve:]
    plan = []
    for w, topic in enumerate(order):
        concept, lab, proof, question, answer, a, b = lesson(topic)
        options = [answer, a, b]
        offset = (w + 1) % 3
        options = options[offset:] + options[:offset]
        stage = (
            "Foundations"
            if w < weeks / 3
            else "Application" if w < weeks * 2 / 3 else "Validation"
        )
        target = project if topic in ["Portfolio", "Capstone"] else topic
        work = [
            ("Understand", f"Study {topic} and explain it in your own words.", concept),
            (
                "Design",
                f"Plan a small {topic} exercise.",
                f"Use {project}. Sketch one success path, one invalid input and what each should produce.",
            ),
            ("Build", lab, f"Apply this to {project}. Keep a short change log."),
            ("Verify", f"Test {target} under a failure condition.", proof),
            ("Review", f"Document your {topic} result and complete the quiz.", proof),
        ]
        if topic in order[:w]:
            work[0] = (
                "Recall",
                f"Reconstruct your previous {topic} example without notes.",
                concept,
            )
            challenges = [
                "handle an empty input",
                "recover from a failed dependency",
                "measure performance on a larger example",
                "simplify setup for a teammate",
                "diagnose an intermittent error",
                "validate an unexpected format",
                "compare two design choices",
                "trace a request end to end",
                "reproduce a bug from a fresh setup",
            ]
            challenge = challenges[order[:w].count(topic) - 1]
            advanced = {
                "Docker": [
                    (
                        "trace an incorrect port mapping",
                        "Save container logs and a successful health request.",
                        "What maps host traffic to a container port?",
                        "Port publishing",
                        "A volume",
                        "A build label",
                    ),
                    (
                        "restore data after restarting the container",
                        "Show the same record before and after recreating the container.",
                        "Which resource persists data across container replacements?",
                        "Named volume",
                        "Process ID",
                        "Image tag",
                    ),
                ],
                "REST": [
                    (
                        "paginate an empty response",
                        "Test the first, last and empty pages.",
                        "What status fits a successful JSON list response?",
                        "200",
                        "404",
                        "503",
                    ),
                    (
                        "return a useful error when a dependency times out",
                        "Save the error body and the retry behavior.",
                        "Which code signals temporary service unavailability?",
                        "503",
                        "201",
                        "400",
                    ),
                ],
                "Kubernetes": [
                    (
                        "repair a Service selector mismatch",
                        "Show endpoints before and after the label fix.",
                        "What connects a Service with matching Pods?",
                        "Selector",
                        "Container image",
                        "Namespace name alone",
                    )
                ],
            }
            if topic in advanced and order[:w].count(topic) <= len(advanced[topic]):
                challenge, proof, question, answer, a, b = advanced[topic][
                    order[:w].count(topic) - 1
                ]
                options = [answer, a, b]
                options = options[offset:] + options[:offset]
                work[3] = ("Verify", f"Test how to {challenge}.", proof)
                work[4] = (
                    "Review",
                    "Explain the failure and the recovery in your own words.",
                    proof,
                )
            work[1] = (
                "Design",
                f"Plan how to {challenge}.",
                f"Write a test case for {project} and predict the outcome before changing it.",
            )
            work[2] = (
                "Extend",
                f"Extend {topic} in {project} to {challenge}.",
                "Compare two implementations with the same inputs and record trade-offs.",
            )
        for j, (label, task, detail) in enumerate(work):
            plan.append(
                dict(
                    id=len(plan),
                    day=w * 7 + j + 1,
                    week=w + 1,
                    stage=stage,
                    label=label,
                    topic=topic,
                    task=task,
                    detail=detail,
                    proof=proof,
                    url=RESOURCES.get(
                        topic,
                        "https://www.youtube.com/results?search_query="
                        + quote_plus(topic + " tutorial"),
                    ),
                    quiz=(
                        dict(question=question, options=options, answer=answer)
                        if j == 4
                        else None
                    ),
                    budget=f"{minutes//3} min reading · {minutes//2} min hands-on · {minutes-minutes//3-minutes//2} min review",
                )
            )
    return plan
