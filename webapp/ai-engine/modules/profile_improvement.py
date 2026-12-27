"""
Profile Improvement Module — Resume Rewrites, Enhancements, Company-Specific Tips
"""
import json
import logging
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate

logger = logging.getLogger(__name__)

PROFILE_IMPROVEMENT_PROMPT = PromptTemplate(
    input_variables=["resume_text", "role", "company", "pros", "cons"],
    template="""
You are a professional resume writer and career strategist who has helped 10,000+ engineers land FAANG offers.

Provide actionable, specific improvements for this resume.

TARGET ROLE: {role}
TARGET COMPANY: {company}
RESUME STRENGTHS: {pros}
RESUME GAPS: {cons}

RESUME TEXT:
{resume_text}

Return ONLY a valid JSON object — no markdown, no explanation:
{{
  "resume_rewrite": [
    "<Specific line-level rewrite suggestion 1 — show before/after>",
    "<Specific line-level rewrite suggestion 2>",
    "<Specific line-level rewrite suggestion 3>",
    "<Specific line-level rewrite suggestion 4>",
    "<Specific line-level rewrite suggestion 5>"
  ],
  "enhancements": [
    "<Profile enhancement recommendation 1>",
    "<Profile enhancement recommendation 2>",
    "<Profile enhancement recommendation 3>",
    "<Profile enhancement recommendation 4>"
  ],
  "company_specific": [
    "<Company-specific tip 1 for {company}: concrete advice>",
    "<Company-specific tip 2 for {company}: concrete advice>",
    "<Company-specific tip 3 for {company}: concrete advice>"
  ]
}}

Rules:
- resume_rewrite: 4-6 specific, actionable rewrites with before/after examples when possible
- enhancements: 3-5 structural or content improvements
- company_specific: 2-4 tweaks specifically for the target company culture & hiring bar
- If no company specified, give general top-tech-company advice
- Return ONLY the JSON, nothing else
"""
)


def run_profile_improvement(
    llm: ChatGoogleGenerativeAI,
    resume_text: str,
    role: str,
    company: str,
    pros: list,
    cons: list,
) -> dict:
    """Generate profile improvement suggestions using Gemini."""
    try:
        chain = PROFILE_IMPROVEMENT_PROMPT | llm
        result = chain.invoke({
            "resume_text": resume_text[:6000],
            "role": role,
            "company": company or "top tech companies",
            "pros": "; ".join(pros) if pros else "general strengths",
            "cons": "; ".join(cons) if cons else "general weaknesses",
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
        content = content.strip()
        if content.startswith("```"):
            content = content.split("```")[1]
            if content.startswith("json"):
                content = content[4:]
        content = content.strip()
        return json.loads(content)
    except json.JSONDecodeError as e:
        logger.error(f"Profile improvement JSON parse error: {e}")
        raise ValueError(f"Invalid JSON from AI for profile improvement: {e}")
    except Exception as e:
        logger.error(f"Profile improvement error: {e}")
        raise
