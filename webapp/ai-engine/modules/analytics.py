"""
Analytics Module — Resume Scoring, Pros/Cons, Skill Gaps
"""
import json
import logging
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate

logger = logging.getLogger(__name__)

ANALYTICS_PROMPT = PromptTemplate(
    input_variables=["resume_text", "role", "company"],
    template="""
You are an expert technical recruiter and career coach with 15+ years of experience.

Analyze the following resume for the target role and company. Return ONLY a valid JSON object — no markdown, no explanation, no extra text.

TARGET ROLE: {role}
TARGET COMPANY: {company}

RESUME TEXT:
{resume_text}

Return this exact JSON structure:
{{
  "score": <integer 0-100>,
  "score_label": "<Excellent|Good|Fair|Needs Work>",
  "breakdown": [
    {{"label": "ATS Compatible", "value": <0-100>}},
    {{"label": "Keyword Match", "value": <0-100>}},
    {{"label": "Formatting", "value": <0-100>}},
    {{"label": "Impact Score", "value": <0-100>}},
    {{"label": "Experience Relevance", "value": <0-100>}}
  ],
  "pros": [
    "<strength 1>",
    "<strength 2>",
    "<strength 3>",
    "<strength 4>"
  ],
  "cons": [
    "<gap 1>",
    "<gap 2>",
    "<gap 3>",
    "<gap 4>"
  ],
  "skill_gaps": ["<missing skill 1>", "<missing skill 2>", "<missing skill 3>"],
  "suggested_skills": [
    {{"skill": "<skill name>", "time_estimate": "<X weeks>", "priority": "<High|Medium|Low>"}},
    {{"skill": "<skill name>", "time_estimate": "<X weeks>", "priority": "<High|Medium|Low>"}},
    {{"skill": "<skill name>", "time_estimate": "<X weeks>", "priority": "<High|Medium|Low>"}},
    {{"skill": "<skill name>", "time_estimate": "<X weeks>", "priority": "<High|Medium|Low>"}}
  ]
}}

Rules:
- score must be an integer between 0 and 100
- pros and cons must each have 3-5 items
- suggested_skills must have 3-5 items
- Return ONLY the JSON, nothing else
"""
)


def run_analytics(llm: ChatGoogleGenerativeAI, resume_text: str, role: str, company: str) -> dict:
    """Generate resume analytics using Gemini."""
    try:
        chain = ANALYTICS_PROMPT | llm
        result = chain.invoke({
            "resume_text": resume_text[:8000],  # Token limit safety
            "role": role,
            "company": company or "any top tech company",
        })
        content = result.content if hasattr(result, "content") else str(result)
        if isinstance(content, list):
            parts = []
            for item in content:
                if isinstance(item, dict) and "text" in item:
                    parts.append(str(item["text"]))
                else:
                    parts.append(str(item))
            content = "".join(parts)
        elif not isinstance(content, str):
            content = str(content)
        # Strip markdown code fences if present
        content = content.strip()
        if content.startswith("```"):
            content = content.split("```")[1]
            if content.startswith("json"):
                content = content[4:]
        content = content.strip()
        return json.loads(content)
    except json.JSONDecodeError as e:
        logger.error(f"Analytics JSON parse error: {e}")
        raise ValueError(f"Invalid JSON from AI for analytics: {e}")
    except Exception as e:
        logger.error(f"Analytics error: {e}")
        raise
