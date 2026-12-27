import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GradText, Badge, Card, ProgressBar, PrimaryBtn, OutlineBtn } from '../components/UI';
import CircleIcon from '@mui/icons-material/Circle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import html2pdf from 'html2pdf.js';

// ── Fallback demo data ──────────────────────────────────────────
const DEMO_DATA = {
  analytics: {
    score: 72,
    score_label: 'Good',
    breakdown: [
      { label: 'ATS Compatible', value: 88 },
      { label: 'Keyword Match', value: 65 },
      { label: 'Formatting', value: 90 },
      { label: 'Impact Score', value: 55 },
    ],
    pros: [
      'Strong JavaScript fundamentals',
      '2+ years of React experience',
      'Clear project descriptions',
      'Professional communication tone',
    ],
    cons: [
      'Missing system design keywords',
      'No cloud/AWS experience',
      'Leadership not highlighted',
      'Lacks quantifiable metrics',
    ],
    skill_gaps: ['TypeScript', 'System Design', 'AWS', 'CI/CD'],
    suggested_skills: [
      { skill: 'TypeScript', time_estimate: '2 weeks', priority: 'High' },
      { skill: 'System Design', time_estimate: '3 weeks', priority: 'High' },
      { skill: 'AWS Cloud', time_estimate: '4 weeks', priority: 'Medium' },
      { skill: 'Docker/K8s', time_estimate: '2 weeks', priority: 'Medium' },
    ],
  },
  learning_path: {
    total_duration: '11 weeks',
    milestones: [
      {
        step: 1,
        title: 'TypeScript Mastery',
        duration: '2 weeks',
        status: 'completed',
        resources: [
          { title: 'TypeScript Handbook', type: 'Docs', url: 'https://www.typescriptlang.org/docs/' },
          { title: 'Matt Pocock Course', type: 'Course', url: 'https://www.totaltypescript.com/' },
        ],
        projects: ['Rewrite portfolio project in TS'],
      },
      {
        step: 2,
        title: 'System Design Fundamentals',
        duration: '3 weeks',
        status: 'active',
        resources: [
          { title: 'Grokking System Design', type: 'Course', url: 'https://www.educative.io/courses/grokking-the-system-design-interview' },
          { title: 'ByteByteGo', type: 'YouTube', url: 'https://www.youtube.com/@ByteByteGo' },
        ],
        projects: ['Design URL shortener', 'Design Twitter feed'],
      },
      {
        step: 3,
        title: 'AWS Cloud Practitioner',
        duration: '4 weeks',
        status: 'pending',
        resources: [
          { title: 'AWS Free Tier', type: 'Hands-on', url: 'https://aws.amazon.com/free/' },
          { title: 'A Cloud Guru', type: 'Course', url: 'https://acloudguru.com/' },
        ],
        projects: ['Deploy app on EC2', 'Set up S3 + CloudFront'],
      },
      {
        step: 4,
        title: 'Advanced React Patterns',
        duration: '2 weeks',
        status: 'pending',
        resources: [
          { title: 'Kent C. Dodds', type: 'Blog', url: 'https://kentcdodds.com/' },
          { title: 'React Docs', type: 'Docs', url: 'https://react.dev/' },
        ],
        projects: ['Build compound component library'],
      },
    ],
  },
  profile_improvement: {
    resume_rewrite: [
      "Replace 'Responsible for' with action verbs: 'Architected', 'Led', 'Optimized'",
      "Add metric: 'Reduced bundle size by 40%, improving load time from 3.2s to 1.9s'",
      "Include TypeScript in skills section — critical for target role",
      "Add a 'Key Achievements' section at the top",
    ],
    enhancements: [
      'Add a GitHub link with pinned repositories',
      'Include LinkedIn profile URL',
      'Add open-source contributions section',
      'Consider adding a professional summary (2-3 lines)',
    ],
    company_specific: [
      "Google: Emphasize large-scale systems and data structures",
      "Stripe: Highlight API integration experience and reliability engineering",
      "Meta: Showcase cross-functional collaboration and product impact",
    ],
  },
};

const STATUS_CONFIG = {
  completed: { color: 'text-emerald-500', bg: 'bg-emerald-500', border: 'border-emerald-300', badge: 'green', label: 'Done' },
  active: { color: 'text-blue-600', bg: 'bg-blue-600', border: 'border-blue-400', badge: 'blue', label: 'In Progress' },
  pending: { color: 'text-t3', bg: 'bg-bg3', border: 'border-[rgba(0,0,0,0.1)]', badge: 'default', label: '' },
};

function ScoreRing({ score }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center w-36 h-36">
      <svg className="absolute inset-0 -rotate-90" width="144" height="144">
        <circle cx="72" cy="72" r="54" fill="none" stroke="#f1f3f9" strokeWidth="10" />
        <circle
          cx="72" cy="72" r="54" fill="none"
          stroke="url(#grad)" strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center z-10">
        <div className="font-heading font-extrabold text-4xl grad-text leading-none">{score}</div>
        <div className="text-xs text-t3 mt-1">/ 100</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResult');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData(parsed.result || parsed); // eslint-disable-line react-hooks/set-state-in-effect
      } catch {
        setData(DEMO_DATA);
      }
    } else {
      setData(DEMO_DATA);
    }
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  const { analytics, learning_path, profile_improvement } = data;
  const tabs = ['overview', 'roadmap', 'improvements', 'skills'];

  const scoreLabel = analytics.score >= 80 ? 'Excellent' : analytics.score >= 60 ? 'Good' : 'Needs Work';
  const scoreBadgeColor = analytics.score >= 80 ? 'green' : analytics.score >= 60 ? 'gold' : 'red';

  const downloadReport = () => {
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb; text-align: center; margin-bottom: 30px;">Career Intelligence Report</h1>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #2563eb; margin-bottom: 15px;">Resume Score: ${analytics.score}/100</h2>
          <p style="font-weight: bold; color: ${scoreBadgeColor === 'green' ? '#10b981' : scoreBadgeColor === 'gold' ? '#f59e0b' : '#ef4444'};">${scoreLabel}</p>
        </div>

        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">Score Breakdown</h3>
        ${(analytics.breakdown || []).map(b => `
          <div style="margin: 10px 0;">
            <div style="display: flex; justify-content: space-between;">
              <span>${b.label}</span>
              <span>${b.value}%</span>
            </div>
            <div style="background: #e5e7eb; height: 8px; border-radius: 4px; margin-top: 5px;">
              <div style="background: #2563eb; height: 100%; width: ${b.value}%; border-radius: 4px;"></div>
            </div>
          </div>
        `).join('')}

        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 30px;">Strengths</h3>
        <ul>
          ${(analytics.pros || []).map(p => `<li style="margin: 5px 0;">${p}</li>`).join('')}
        </ul>

        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 30px;">Areas for Improvement</h3>
        <ul>
          ${(analytics.cons || []).map(c => `<li style="margin: 5px 0;">${c}</li>`).join('')}
        </ul>

        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 30px;">Suggested Skills</h3>
        <ul>
          ${(analytics.suggested_skills || []).map(s => `<li style="margin: 5px 0;">${s.skill || s} ${s.time_estimate ? `(${s.time_estimate})` : ''} ${s.priority ? `- ${s.priority} Priority` : ''}</li>`).join('')}
        </ul>

        ${learning_path ? `
          <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 30px;">Learning Roadmap (${learning_path.total_duration})</h3>
          ${(learning_path.milestones || []).map(m => `
            <div style="margin: 15px 0; padding: 10px; border-left: 4px solid ${m.status === 'completed' ? '#10b981' : m.status === 'active' ? '#2563eb' : '#e5e7eb'}; background: #f9fafb;">
              <h4>${m.title} (${m.duration})</h4>
              <p>Status: ${STATUS_CONFIG[m.status]?.label || m.status}</p>
              ${m.resources ? `<p>Resources: ${m.resources.map(r => r.title).join(', ')}</p>` : ''}
              ${m.projects ? `<p>Projects: ${m.projects.join(', ')}</p>` : ''}
            </div>
          `).join('')}
        ` : ''}

        ${profile_improvement ? `
          <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 30px;">Profile Improvement Suggestions</h3>
          ${profile_improvement.resume_rewrite ? `
            <h4>Resume Rewrite Tips</h4>
            <ul>
              ${(profile_improvement.resume_rewrite || []).map(tip => `<li style="margin: 5px 0;">${tip}</li>`).join('')}
            </ul>
          ` : ''}
          ${profile_improvement.enhancements ? `
            <h4>Additional Enhancements</h4>
            <ul>
              ${(profile_improvement.enhancements || []).map(enh => `<li style="margin: 5px 0;">${enh}</li>`).join('')}
            </ul>
          ` : ''}
        ` : ''}
      </div>
    `;

    const opt = {
      margin: 1,
      filename: 'career-intelligence-report.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen pt-[66px] bg-bg">
      {/* Dashboard Header */}
      <div className="bg-white border-b border-[rgba(0,0,0,0.08)] px-[5vw] py-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-heading text-2xl font-extrabold">Career Intelligence Report 👋</h1>
            <p className="text-t2 text-sm mt-1">Here's your AI-powered career analysis.</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-4 py-1.5 rounded-lg text-[13px] font-medium capitalize transition-all duration-200 font-body
                  ${activeTab === t
                    ? 'bg-blue-600 text-white border border-blue-600'
                    : 'text-t2 border border-[rgba(0,0,0,0.13)] hover:bg-bg3'
                  }`}
              >
                {t}
              </button>
            ))}
            <PrimaryBtn onClick={downloadReport} className="!py-1.5 !px-4 !text-[13px]">
              Download Report
            </PrimaryBtn>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-[5vw] py-8">

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div className="space-y-6 fadeup">
            {/* Score row */}
            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6">
              {/* Score card */}
              <Card className="!p-8 text-center flex flex-col items-center gap-4 min-w-[200px]">
                <div className="text-sm text-t3 font-medium">Resume Score</div>
                <ScoreRing score={analytics.score} />
                <Badge color={scoreBadgeColor}>{scoreLabel}</Badge>
              </Card>

              {/* Breakdown */}
              <Card className="!p-7">
                <div className="font-semibold mb-5">Score Breakdown</div>
                <div className="space-y-4">
                  {(analytics.breakdown || []).map((b) => (
                    <div key={b.label}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm text-t2">{b.label}</span>
                        <span className="text-sm font-semibold">{b.value}%</span>
                      </div>
                      <ProgressBar value={b.value} />
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Pros / Cons / Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Card className="!p-6">
                <div className="font-semibold mb-4 text-emerald-600">✓ Strengths</div>
                <div className="space-y-2">
                  {(analytics.pros || []).map((p) => (
                    <div key={p} className="text-[13px] text-t2 pl-3 border-l-2 border-emerald-400">{p}</div>
                  ))}
                </div>
              </Card>
              <Card className="!p-6">
                <div className="font-semibold mb-4 text-red-500">✗ Gaps</div>
                <div className="space-y-2">
                  {(analytics.cons || []).map((c) => (
                    <div key={c} className="text-[13px] text-t2 pl-3 border-l-2 border-red-400">{c}</div>
                  ))}
                </div>
              </Card>
              <Card className="!p-6">
                <div className="font-semibold mb-4 text-blue-600">💡 Suggestions</div>
                <div className="space-y-2">
                  {(analytics.suggested_skills || []).map((s) => (
                    <div key={s.skill || s} className="text-[13px] text-t2 pl-3 border-l-2 border-blue-400">
                      <span className="font-medium">{s.skill || s}</span>
                      {s.time_estimate && <span className="text-t3"> · {s.time_estimate}</span>}
                      {s.priority && (
                        <span className={`ml-2 text-[11px] font-semibold ${s.priority === 'High' ? 'text-red-500' : 'text-amber-500'}`}>
                          {s.priority}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ── ROADMAP TAB ── */}
        {activeTab === 'roadmap' && (
          <div className="fadeup">
            <div className="mb-6">
              <h2 className="font-heading text-[22px] font-bold mb-1.5">Your Learning Roadmap</h2>
              <p className="text-t2 text-sm">
                Personalized path to your target role.
                {learning_path?.total_duration && (
                  <span className="ml-2">
                    <Badge color="blue">{learning_path.total_duration} total</Badge>
                  </span>
                )}
              </p>
            </div>
            <div className="space-y-3">
              {(learning_path?.milestones || []).map((item) => {
                const cfg = STATUS_CONFIG[item.status] || STATUS_CONFIG.pending;
                return (
                  <Card
                    key={item.step}
                    className={`!py-5 !px-6 border-l-[3px] !border-l-current ${cfg.border}`}
                    style={{ borderLeftColor: item.status === 'completed' ? '#10b981' : item.status === 'active' ? '#2563eb' : 'rgba(0,0,0,0.1)' }}
                  >
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        {/* Step circle */}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold flex-shrink-0
                            ${item.status === 'completed' ? 'bg-emerald-500 text-white' : item.status === 'active' ? 'bg-blue-600 text-white' : 'bg-bg3 text-t3'}`}
                        >
                          {item.status === 'completed' ? '✓' : item.step}
                        </div>
                        <div>
                          <div className="font-semibold text-[15px]">{item.title}</div>
                          {/* Resources */}
                          {item.resources?.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-1.5">
                              {item.resources.map((r) => (
                                <a
                                  key={r.title}
                                  href={r.url || '#'}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[12px] text-blue-600 flex items-center gap-0.5 hover:underline"
                                >
                                  {r.title}
                                  <OpenInNewIcon sx={{ fontSize: 11 }} />
                                </a>
                              ))}
                            </div>
                          )}
                          {/* Projects */}
                          {item.projects?.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {item.projects.map((p) => (
                                <span key={p} className="text-[11px] bg-bg3 text-t2 px-2.5 py-0.5 rounded-full">{p}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 flex-shrink-0">
                        <span className="text-xs text-t3">{item.duration}</span>
                        {item.status !== 'pending' && (
                          <Badge color={cfg.badge} small>{cfg.label}</Badge>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* ── IMPROVEMENTS TAB ── */}
        {activeTab === 'improvements' && (
          <div className="fadeup space-y-6">
            <div>
              <h2 className="font-heading text-[22px] font-bold mb-1.5">Profile Improvement</h2>
              <p className="text-t2 text-sm">AI-powered suggestions to strengthen your profile.</p>
            </div>

            {/* Resume Rewrite */}
            <Card className="!p-6">
              <div className="font-semibold mb-4 text-t1 flex items-center gap-2">
                ✏️ Resume Rewrite Suggestions
              </div>
              <div className="space-y-2.5">
                {(profile_improvement?.resume_rewrite || []).map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-bg3 rounded-xl">
                    <span className="text-blue-600 font-bold text-sm mt-0.5">{i + 1}.</span>
                    <p className="text-[13px] text-t2 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Enhancements */}
            <Card className="!p-6">
              <div className="font-semibold mb-4 text-t1 flex items-center gap-2">
                🚀 Profile Enhancements
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {(profile_improvement?.enhancements || []).map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 border border-[rgba(0,0,0,0.08)] rounded-xl">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-[13px] text-t2">{item}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Company-Specific */}
            {(profile_improvement?.company_specific?.length > 0) && (
              <Card className="!p-6">
                <div className="font-semibold mb-4 text-t1 flex items-center gap-2">
                  🏢 Company-Specific Tweaks
                </div>
                <div className="space-y-2.5">
                  {profile_improvement.company_specific.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                      <span className="text-amber-500 font-bold text-sm mt-0.5 flex-shrink-0">→</span>
                      <p className="text-[13px] text-t2">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <div className="text-center pt-4">
              <PrimaryBtn onClick={() => navigate('/upload')} className="!py-3 !px-8">
                Analyze Another Resume →
              </PrimaryBtn>
            </div>
          </div>
        )}

        {/* ── SKILLS TAB ── */}
        {activeTab === 'skills' && (
          <div className="fadeup space-y-6">
            <div>
              <h2 className="font-heading text-[22px] font-bold mb-1.5">Skill Gap Analysis</h2>
              <p className="text-t2 text-sm">Skills you need to learn for your target role.</p>
            </div>

            {/* Skill gaps quick view */}
            {analytics.skill_gaps?.length > 0 && (
              <Card className="!p-6">
                <div className="font-semibold mb-4">Missing Skills</div>
                <div className="flex flex-wrap gap-2">
                  {analytics.skill_gaps.map((skill) => (
                    <span key={skill} className="bg-red-50 text-red-600 border border-red-200 text-xs font-semibold px-3 py-1 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            )}

            {/* Suggested skills grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(analytics.suggested_skills || []).map((item) => {
                const skill = item.skill || item;
                const time = item.time_estimate || '';
                const priority = item.priority || '';
                return (
                  <Card key={skill} hover className="!p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="font-semibold text-[15px]">{skill}</div>
                      {priority && (
                        <Badge color={priority === 'High' ? 'red' : 'gold'} small>{priority} Priority</Badge>
                      )}
                    </div>
                    {time && (
                      <div className="text-xs text-t3 flex items-center gap-1">
                        ⏱ Estimated: <span className="font-medium text-t2">{time}</span>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>

            <div className="text-center pt-4">
              <OutlineBtn onClick={() => setActiveTab('roadmap')} className="!py-3 !px-8">
                View Full Learning Roadmap →
              </OutlineBtn>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
