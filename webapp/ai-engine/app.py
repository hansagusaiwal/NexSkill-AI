"""
NexSkill AI — Flask AI Engine
Exposes POST /analyze endpoint to process resume PDFs with Gemini via LangChain
"""
import os
import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from utils.pdf_extractor import extract_text_from_pdf
from modules.analytics import run_analytics
from modules.learning_path import run_learning_path
from modules.profile_improvement import run_profile_improvement

# ── Setup ─────────────────────────────────────────────────────
load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(levelname)s — %(name)s — %(message)s")
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# ── Gemini LLM ────────────────────────────────────────────────
def normalize_form_text(value) -> str:
    """
    Normalize incoming form values to a safe string.
    Handles list/tuple payloads from multipart clients.
    """
    if value is None:
        return ""
    if isinstance(value, (list, tuple)):
        # Keep the first non-empty value when repeated fields are sent.
        for item in value:
            if item is None:
                continue
            text = str(item).strip()
            if text:
                return text
        return ""
    return str(value).strip()


def get_llm():
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise EnvironmentError("Set GEMINI_API_KEY or GOOGLE_API_KEY in environment")
    try:
        from langchain_google_genai import ChatGoogleGenerativeAI
        # Use env override first; keep a modern default model for stability.
        model_name = os.getenv("GEMINI_MODEL", "gemini-3-flash-preview").strip()
        return ChatGoogleGenerativeAI(
            model="gemini-3-flash-preview",
            temperature=0.3,
        )
    except Exception as e:
        logger.error(f"Failed to initialize Gemini LLM: {e}")
        raise


# ── Routes ────────────────────────────────────────────────────
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "nexskill-ai-engine"})


@app.route("/analyze", methods=["POST"])
def analyze():
    """
    POST /analyze
    multipart/form-data:
      - resume: PDF file (required)
      - role: string (required)
      - company: string (optional)
    """
    # ── Validate inputs ──────────────────────────────────────
    if "resume" not in request.files:
        return jsonify({"error": "Resume file is required"}), 400

    file = request.files["resume"]
    role = normalize_form_text(request.form.getlist("role"))
    company = normalize_form_text(request.form.getlist("company"))

    if not role:
        return jsonify({"error": "Target role is required"}), 400

    if not file.filename.lower().endswith(".pdf"):
        return jsonify({"error": "Only PDF files are supported"}), 400

    # ── Extract text ─────────────────────────────────────────
    file_bytes = file.read()
    if not file_bytes:
        return jsonify({"error": "Empty file uploaded"}), 400

    resume_text = extract_text_from_pdf(file_bytes)

    if not resume_text or len(resume_text.strip()) < 50:
        # Fallback: use filename as minimal context
        resume_text = f"Resume file: {file.filename}. Unable to extract detailed text."
        logger.warning("Low-quality text extracted from PDF — using filename fallback")

    logger.info(f"Analyzing resume | role={role} | company={company} | text_len={len(resume_text)}")

    # ── Initialize LLM ───────────────────────────────────────
    try:
        llm = get_llm()
    except EnvironmentError as e:
        return jsonify({"error": str(e)}), 500

    # ── Step 1: Analytics ────────────────────────────────────
    try:
        analytics = run_analytics(llm, resume_text, role, company)
        logger.info(f"Analytics complete — score={analytics.get('score')}")
    except Exception as e:
        logger.error(f"Analytics failed: {e}")
        return jsonify({"error": f"Analytics module failed: {str(e)}"}), 500

    # ── Step 2: Learning Path ────────────────────────────────
    try:
        skill_gaps = analytics.get("skill_gaps", [])
        learning_path = run_learning_path(llm, resume_text, role, company, skill_gaps)
        logger.info("Learning path complete")
    except Exception as e:
        logger.error(f"Learning path failed: {e}")
        return jsonify({"error": f"Learning path module failed: {str(e)}"}), 500

    # ── Step 3: Profile Improvement ──────────────────────────
    try:
        pros = analytics.get("pros", [])
        cons = analytics.get("cons", [])
        profile_improvement = run_profile_improvement(llm, resume_text, role, company, pros, cons)
        logger.info("Profile improvement complete")
    except Exception as e:
        logger.error(f"Profile improvement failed: {e}")
        return jsonify({"error": f"Profile improvement module failed: {str(e)}"}), 500

    # ── Compose response ─────────────────────────────────────
    return jsonify({
        "success": True,
        "resume_text": resume_text[:500],  # Return snippet only
        "analytics": analytics,
        "learning_path": learning_path,
        "profile_improvement": profile_improvement,
    })


# ── Entry point ───────────────────────────────────────────────
if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_ENV", "development") == "development"
    logger.info(f"🧠 Flask AI Engine starting on port {port}")
    app.run(host="0.0.0.0", port=port, debug=debug)
