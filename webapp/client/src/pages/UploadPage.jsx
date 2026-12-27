import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  TextField,
  LinearProgress,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { GradText, Badge, PrimaryBtn, Card } from '../components/UI';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export default function UploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [progressMsg, setProgressMsg] = useState('');

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type === 'application/pdf') {
      setFile(f);
      setError('');
    } else {
      setError('Please upload a PDF file.');
    }
  }

  function handleFileChange(e) {
    const f = e.target.files[0];
    if (f && f.type === 'application/pdf') {
      setFile(f);
      setError('');
    } else {
      setError('Please upload a PDF file.');
    }
  }

  async function handleAnalyze() {
    if (!file) return setError('Please upload a resume.');
    if (!role.trim()) return setError('Please enter your target role.');

    setLoading(true);
    setProgress(5);
    setProgressMsg('Uploading resume...');
    setError('');

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('role', role.trim());
    formData.append('company', company.trim());

    try {
      setProgress(20);
      setProgressMsg('Extracting resume text...');

      const res = await axios.post(`${API_BASE}/api/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (evt) => {
          const pct = Math.round((evt.loaded / evt.total) * 30);
          setProgress(20 + pct);
        },
      });

      setProgress(60);
      setProgressMsg('Running AI analysis...');

      await new Promise((r) => setTimeout(r, 600));
      setProgress(80);
      setProgressMsg('Generating learning path...');

      await new Promise((r) => setTimeout(r, 400));
      setProgress(95);
      setProgressMsg('Finalizing results...');

      await new Promise((r) => setTimeout(r, 300));
      setProgress(100);

      // Store result in sessionStorage and navigate
      sessionStorage.setItem('analysisResult', JSON.stringify(res.data));
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.error ||
          'Analysis failed. Please check that the backend is running.'
      );
      setLoading(false);
      setProgress(0);
      setProgressMsg('');
    }
  }

  return (
    <div className="min-h-screen pt-[90px] pb-16 px-[5vw] bg-bg">
      <div className="max-w-[600px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge color="blue">Step 1 of 1</Badge>
          <h1
            className="font-heading font-extrabold mt-4 mb-3"
            style={{ fontSize: 'clamp(28px,4vw,42px)' }}
          >
            Upload Your <GradText>Resume</GradText>
          </h1>
          <p className="text-t2 text-base">
            PDF format — our AI will analyze it instantly.
          </p>
        </div>

        <Card className={`!p-0 ${loading ? 'animate-pulse' : ''}`}>
          {/* Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => !file && fileInputRef.current?.click()}
            className={`
              border-2 border-dashed rounded-2xl p-14 text-center transition-all duration-200 cursor-pointer
              ${dragging ? 'border-blue-500 bg-blue-50' : 'border-[rgba(0,0,0,0.13)] hover:border-blue-300 hover:bg-blue-50/40'}
              ${file ? 'cursor-default' : ''}
              ${loading ? 'border-blue-400 bg-blue-50/60 shadow-lg animate-pulse' : ''}
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />

            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center"
                >
                  <CheckCircleIcon sx={{ color: '#10b981', fontSize: 32 }} />
                </div>
                <div className="font-semibold text-t1">{file.name}</div>
                <div className="text-sm text-emerald-500 font-medium">Ready to analyze</div>
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); fileInputRef.current.value = ''; }}
                  className="text-xs text-t3 hover:text-red-500 underline mt-1"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center"
                >
                  <CloudUploadIcon sx={{ color: '#2563eb', fontSize: 32 }} />
                </div>
                <div className="font-semibold text-t1">Drag & drop your resume here</div>
                <div className="text-sm text-t3">or click to browse — PDF supported</div>
              </div>
            )}
          </div>

          {/* Inputs */}
          <div className="p-6 space-y-4">
            <TextField
              label="Target Role *"
              placeholder="e.g. Senior Frontend Engineer"
              fullWidth
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={loading}
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                  fontFamily: 'Inter, sans-serif',
                },
              }}
            />
            <TextField
              label="Target Company (optional)"
              placeholder="e.g. Google, Stripe, Meta"
              fullWidth
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              disabled={loading}
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                  fontFamily: 'Inter, sans-serif',
                },
              }}
            />

            {/* Progress */}
            {loading && (
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <CircularProgress
                    size={24}
                    sx={{
                      color: '#2563eb',
                      animation: 'spin 1s linear infinite',
                    }}
                  />
                  <div className="text-sm font-medium text-t1 animate-pulse">
                    {progressMsg}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-t3">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="relative">
                    <LinearProgress
                      variant="determinate"
                      value={progress}
                      sx={{
                        height: 8,
                        borderRadius: 99,
                        backgroundColor: '#f1f3f9',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(90deg,#2563eb,#0ea5e9)',
                          borderRadius: 99,
                          animation: 'progress-shine 2s ease-in-out infinite',
                        },
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-full"></div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center gap-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <Alert severity="error" sx={{ borderRadius: '10px', fontSize: '13px' }}>
                {error}
              </Alert>
            )}

            <PrimaryBtn
              block
              onClick={handleAnalyze}
              disabled={loading || !file || !role.trim()}
              className={`!py-3 !text-sm !font-semibold ${loading ? 'animate-pulse' : ''}`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <CircularProgress size={16} sx={{ color: 'white' }} />
                  <span>{progressMsg || 'Analyzing...'}</span>
                </div>
              ) : (
                'Analyze My Resume →'
              )}
            </PrimaryBtn>

            <p className="text-center text-xs text-t3">
              Your resume is processed securely and never shared with third parties.
            </p>
          </div>
        </Card>

        {/* Back link */}
        <div className="text-center mt-5">
          <button
            onClick={() => navigate('/')}
            className="bg-none border-none text-t3 text-[13px] cursor-pointer hover:text-t2"
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
