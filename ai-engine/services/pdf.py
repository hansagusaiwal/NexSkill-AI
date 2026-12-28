"""Paginated, local PDF export independent of the browser's print settings."""

from io import BytesIO
from xml.sax.saxutils import escape
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Table,
    TableStyle,
    Spacer,
    PageBreak,
)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4


def generate(r):
    target = BytesIO()
    doc = SimpleDocTemplate(
        target,
        pagesize=A4,
        leftMargin=38,
        rightMargin=38,
        topMargin=75,
        bottomMargin=48,
        title="NexSkill career report",
    )
    story = []

    def paragraph(value, heading=False):
        style = ParagraphStyle(
            "part",
            fontName="Helvetica-Bold" if heading else "Helvetica",
            fontSize=13 if heading else 10.5,
            leading=17 if heading else 14,
            spaceBefore=11 if heading else 3,
            textColor=HexColor("#086458" if heading else "#203b52"),
            keepWithNext=heading,
        )
        story.append(Paragraph(escape(str(value)), style))

    def page(c, doc):
        c.setFillColor(HexColor("#10263a"))
        c.rect(0, 790, 596, 54, fill=1, stroke=0)
        c.setFillColor(HexColor("#92f5ce"))
        c.setFont("Helvetica-Bold", 15)
        c.drawString(44, 809, "NexSkill AI    /    Career studio")
        c.setFillColorRGB(1, 1, 1)
        c.setFont("Helvetica", 10)
        c.drawRightString(
            550, 810, "REPORT " + str(r["id"]) + "     " + r["created"][:10]
        )
        c.setFillColor(HexColor("#45657c"))
        c.drawString(
            44, 27, "Personal study guide   /   Text checks are not a hiring assessment"
        )
        c.drawRightString(550, 27, "Page " + str(doc.page))

    paragraph(r["role"] + "   /   " + (r["company"] or "Independent review"), True)
    paragraph(r.get("summary", r["project"]))
    story.append(Spacer(1, 10))
    metrics = Table(
        [
            ["SKILL COVERAGE", "DOCUMENT CHECKS", "JOB MATCH"],
            [
                str(r["coverage"]) + "%",
                str(r["readiness"]) + "%",
                str(r["jobScore"]) + "%" if r["jobScore"] is not None else "N/A",
            ],
        ],
        colWidths=[169] * 3,
        rowHeights=[24, 33],
    )
    metrics.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), HexColor("#e5f5f1")),
                ("TEXTCOLOR", (0, 0), (-1, -1), HexColor("#085b55")),
                ("FONTSIZE", (0, 0), (-1, 0), 9),
                ("FONTSIZE", (0, 1), (-1, 1), 18),
                ("FONTNAME", (0, 1), (-1, 1), "Helvetica-Bold"),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
            ]
        )
    )
    story.append(metrics)
    paragraph("Skills and evidence", True)
    for heading, key in [
        ("Matched", "matched"),
        ("Missing mentions", "gaps"),
        ("Posting requirements", "requested"),
        ("All detected", "found"),
    ]:
        if r[key]:
            paragraph(heading + "  /  " + ", ".join(r[key]))
    for note in r.get("related", {}).values():
        paragraph(note)
    paragraph("Career directions · skill checklist coverage", True)
    for d in r.get("directions", r["families"]):
        paragraph(
            d["name"]
            + ("   " + str(d["coverage"]) + "%" if "coverage" in d else "")
            + "    /    "
            + ", ".join(d["signals"])
        )
    paragraph("Document review", True)
    paragraph("Detected: " + ", ".join(x[0] for x in r["checks"] if x[1]))
    for tip in r["advice"]:
        paragraph("• " + tip)
    paragraph("Portfolio brief", True)
    paragraph(r["project"])
    story.append(PageBreak())
    paragraph("Study plan   /   " + str(r["minutes"]) + " minutes per day", True)
    paragraph(
        f'{len(r["done"])} of {len(r["plan"])} tasks complete. Review your evidence before each checkpoint.'
    )
    for t in r["plan"]:
        if t.get("label") in ("Build", "Extend") or "label" not in t:
            paragraph(
                "Week "
                + str(t["week"])
                + "   /   "
                + t["topic"]
                + "   /   "
                + t["task"]
            )
    if r.get("portfolio"):
        paragraph("Project evidence", True)
        for item in r["portfolio"]:
            paragraph(item["name"] + "   /   " + item["description"])
            for line in item["bullets"][:3]:
                paragraph("• " + line)
    paragraph("Interview prompts", True)
    for mode in dict.fromkeys(card["mode"] for card in r["cards"]):
        c = next(card for card in r["cards"] if card["mode"] == mode)
        paragraph(mode + "   /   " + c["prompt"])
    if r["work"]["attempts"]:
        paragraph("Latest review: " + r["work"]["attempts"][0]["feedback"])
    doc.build(story, onFirstPage=page, onLaterPages=page)
    return target.getvalue()
