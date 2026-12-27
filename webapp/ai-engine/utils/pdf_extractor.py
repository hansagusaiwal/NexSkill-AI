"""
PDF text extraction utility using PyPDF2
"""
import io
import logging

logger = logging.getLogger(__name__)

try:
    from PyPDF2 import PdfReader
    PYPDF2_AVAILABLE = True
except ImportError:
    PYPDF2_AVAILABLE = False
    logger.warning("PyPDF2 not available — falling back to filename-only mode")


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Extract plain text from PDF bytes.
    Returns extracted text, or empty string on failure.
    """
    if not PYPDF2_AVAILABLE:
        return ""

    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        texts = []
        for page in reader.pages:
            try:
                t = page.extract_text()
                if t:
                    texts.append(t.strip())
            except Exception as e:
                logger.warning(f"Page extraction error: {e}")
        return "\n\n".join(texts)
    except Exception as e:
        logger.error(f"PDF extraction error: {e}")
        return ""
