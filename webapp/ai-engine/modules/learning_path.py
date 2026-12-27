"""
Learning Path Module — Roadmap, Milestones, Projects, Resources
"""
import json
import logging
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate

logger = logging.getLogger(__name__)

LEARNING_PATH_PROMPT = PromptTemplate(
    input_variables=["resume_text", "role", "company", "skill_gaps"],
    template="""
You are a world-class technical learning coach and curriculum designer.

Create a personalized step-by-step learning roadmap for this candidate.

TARGET ROLE: {role}
TARGET COMPANY: {company}
SKILL GAPS TO ADDRESS: {skill_gaps}

RESUME CONTEXT:
{resume_text}

Return ONLY a valid JSON object with this exact structure — no markdown, no explanation:
{{
  "total_duration": "<total estimated duration e.g. '10-12 weeks'>",
  "milestones": [
    {{
      "step": 1,
      "title": "<topic title>",
      "duration": "<e.g. 2 weeks>",
      "status": "completed",
      "resources": [
        {{"title": "<resource name>", "type": "<Course|Book|YouTube|Blog|Docs|Practice>", "url": "<actual URL>"}},
        {{"title": "<resource name>", "type": "<Course|Book|YouTube|Blog|Docs|Practice>", "url": "<actual URL>"}}
      ],
      "projects": ["<hands-on project 1>", "<hands-on project 2>"]
    }},
    {{
      "step": 2,
      "title": "<topic title>",
      "duration": "<e.g. 3 weeks>",
      "status": "active",
      "resources": [
        {{"title": "<resource name>", "type": "<Course|Book|YouTube|Blog|Docs|Practice>", "url": "<actual URL>"}},
        {{"title": "<resource name>", "type": "<Course|Book|YouTube|Blog|Docs|Practice>", "url": "<actual URL>"}}
      ],
      "projects": ["<hands-on project 1>"]
    }},
    {{
      "step": 3,
      "title": "<topic title>",
      "duration": "<e.g. 2 weeks>",
      "status": "pending",
      "resources": [
        {{"title": "<resource name>", "type": "<type>", "url": "<actual URL>"}}
      ],
      "projects": ["<hands-on project 1>"]
    }},
    {{
      "step": 4,
      "title": "<topic title>",
      "duration": "<e.g. 2 weeks>",
      "status": "pending",
      "resources": [
        {{"title": "<resource name>", "type": "<type>", "url": "<actual URL>"}}
      ],
      "projects": ["<hands-on project 1>"]
    }},
    {{
      "step": 5,
      "title": "<topic title>",
      "duration": "<e.g. 1 week>",
      "status": "pending",
      "resources": [
        {{"title": "<resource name>", "type": "<type>", "url": "<actual URL>"}}
      ],
      "projects": ["<hands-on project 1>"]
    }}
  ]
}}

Rules:
- Provide exactly 4-6 milestones
- status of milestone 1 = "completed", milestone 2 = "active", rest = "pending"
- Include real, working resource URLs (YouTube channels, GitHub repos, official docs, courses)
- projects should be concrete, buildable items
- Return ONLY the JSON, nothing else
"""
)


def run_learning_path(llm: ChatGoogleGenerativeAI, resume_text: str, role: str, company: str, skill_gaps: list) -> dict:
    """Generate personalized learning path using Gemini."""
    try:
        chain = LEARNING_PATH_PROMPT | llm
        result = chain.invoke({
            "resume_text": resume_text[:6000],
            "role": role,
            "company": company or "top tech companies",
            "skill_gaps": ", ".join(skill_gaps) if skill_gaps else "general technical skills",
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
        logger.error(f"Learning path JSON parse error: {e}")
        raise ValueError(f"Invalid JSON from AI for learning path: {e}")
    except Exception as e:
        logger.error(f"Learning path error: {e}")
        raise
