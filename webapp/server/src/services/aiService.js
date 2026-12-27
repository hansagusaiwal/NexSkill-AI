import axios from 'axios';
import FormData from 'form-data';

const FLASK_URL = process.env.FLASK_URL || 'http://localhost:5000';

/**
 * Forward resume + metadata to the Flask AI engine.
 * Returns the parsed JSON result { analytics, learning_path, profile_improvement }
 */
export async function analyzeWithFlask({ fileBuffer, filename, role, company }) {
  const form = new FormData();
  form.append('resume', fileBuffer, {
    filename: filename || 'resume.pdf',
    contentType: 'application/pdf',
  });
  form.append('role', role);
  if (company) form.append('company', company);

  const response = await axios.post(`${FLASK_URL}/analyze`, form, {
    headers: form.getHeaders(),
    timeout: 120_000, // 2 min timeout for AI inference
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
  });

  return response.data;
}
