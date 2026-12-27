import { Link } from 'react-router-dom';
import { GradText, Badge, PrimaryBtn, OutlineBtn, Card } from '../components/UI';

const FEATURES = [
  {
    icon: 'https://api.iconify.design/lucide/brain-circuit.svg?color=%232563eb&width=28',
    title: 'Resume Analysis',
    desc: 'Deep AI scan against job descriptions and industry benchmarks to surface every gap.',
  },
  {
    icon: 'https://api.iconify.design/lucide/map.svg?color=%232563eb&width=28',
    title: 'Personalized Roadmap',
    desc: 'Step-by-step learning path tailored to your target role and current skill level.',
  },
  {
    icon: 'https://api.iconify.design/lucide/search.svg?color=%232563eb&width=28',
    title: 'Skill Gap Detection',
    desc: 'Instantly see the skills top companies require that you are currently missing.',
  },
  {
    icon: 'https://api.iconify.design/lucide/building-2.svg?color=%232563eb&width=28',
    title: 'Company Preparation',
    desc: 'Company-specific resume tweaks and interview prep for FAANG and beyond.',
  },
];

const STATS = [
  ['10K+', 'Resumes Analyzed'],
  ['94%', 'Placement Rate'],
  ['500+', 'Companies Covered'],
];

const LOGOS = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Stripe', 'Airbnb'];

const TESTIMONIALS = [
  {
    name: 'Alex Chen',
    role: 'SWE @ Google',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    text: 'NexSkill AI pinpointed exactly what my resume was missing. Landed my Google offer in 6 weeks.',
  },
  {
    name: 'Meera Patel',
    role: 'Frontend Eng @ Stripe',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    text: 'The personalized roadmap was a game-changer. I went from junior to senior-level interviews in 3 months.',
  },
  {
    name: 'James Liu',
    role: 'Staff Eng @ Meta',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    text: 'Best career investment I have made. The AI suggestions transformed my resume from average to outstanding.',
  },
];

const HOW_IT_WORKS = [
  {
    n: '01',
    title: 'Upload Resume',
    img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=220&fit=crop',
    desc: 'Drag & drop your PDF. Our AI extracts every skill, experience, and achievement instantly.',
  },
  {
    n: '02',
    title: 'Set Your Target',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=220&fit=crop',
    desc: 'Pick your dream role and target companies — FAANG, top startups, or any custom company.',
  },
  {
    n: '03',
    title: 'Get Your Roadmap',
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=220&fit=crop',
    desc: 'Receive a personalized, actionable plan with milestones, resources, and project ideas.',
  },
];

export default function Landing() {
  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-[66px]"
        style={{ background: 'linear-gradient(160deg,#f0f4ff 0%,#ffffff 50%,#f0f9ff 100%)' }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(37,99,235,0.06) 1px,transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        {/* Glow orb */}
        <div
          className="absolute -top-[5%] -right-[5%] w-[600px] h-[600px] rounded-full pointer-events-none float"
          style={{ background: 'radial-gradient(circle,rgba(37,99,235,0.08) 0%,transparent 70%)' }}
        />

        <div className="max-w-[1200px] mx-auto px-[5vw] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 py-16">
          {/* Left */}
          <div className="fadeup">
            <div className="mb-5">
              <Badge color="blue">✦ AI-Powered Career Intelligence</Badge>
            </div>
            <h1
              className="font-heading font-extrabold leading-[1.08] tracking-tight mb-6 text-t1"
              style={{ fontSize: 'clamp(38px,5vw,64px)' }}
            >
              Bridge Your<br />
              <GradText>Skill Gap</GradText><br />
              with AI
            </h1>
            <p className="text-t2 max-w-[480px] mb-9 text-[17px] leading-[1.8]">
              Upload your resume and get a personalized roadmap to your dream job — powered by cutting-edge AI that knows what top companies want.
            </p>
            <div className="flex gap-3 flex-wrap mb-11">
              <Link to="/upload">
                <PrimaryBtn className="!py-3.5 !px-7 !text-[15px]">Analyze My Resume →</PrimaryBtn>
              </Link>
              <Link to="/dashboard">
                <OutlineBtn className="!py-3.5 !px-7 !text-[15px]">View Demo</OutlineBtn>
              </Link>
            </div>
            <div className="flex gap-10 flex-wrap">
              {STATS.map(([n, l]) => (
                <div key={l}>
                  <div
                    className="font-heading font-extrabold text-[28px] grad-text"
                  >
                    {n}
                  </div>
                  <div className="text-xs text-t3 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="relative flex justify-center float">
            <div className="relative w-full max-w-[480px]">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&h=700&fit=crop"
                alt="Professional working"
                className="w-full rounded-[20px]"
                style={{ boxShadow: '0 24px 80px rgba(37,99,235,0.18)', border: '1px solid rgba(37,99,235,0.1)' }}
              />
              {/* Score badge */}
              <div
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-4 py-3.5 flex items-center gap-3"
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-heading font-extrabold text-lg"
                  style={{ background: 'linear-gradient(135deg,#2563eb,#0ea5e9)' }}
                >
                  72
                </div>
                <div>
                  <div className="font-semibold text-[13px]">Resume Score</div>
                  <div className="text-[11px] text-emerald-500">↑ +8% improvement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOGOS ── */}
      <section className="py-8 px-[5vw] bg-white border-t border-b border-[rgba(0,0,0,0.08)]">
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="text-xs text-t3 tracking-[0.1em] uppercase font-medium mb-5">Trusted by engineers at</div>
          <div className="flex justify-center gap-10 flex-wrap items-center">
            {LOGOS.map((l) => (
              <div key={l} className="font-heading font-bold text-base text-[#c4c9d9] tracking-tight">{l}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-[5vw] bg-bg">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <Badge color="blue">Platform Features</Badge>
            <h2
              className="font-heading font-extrabold tracking-tight mt-3 mb-3 text-t1"
              style={{ fontSize: 'clamp(26px,4vw,44px)' }}
            >
              Everything to <GradText>land your dream job</GradText>
            </h2>
            <p className="text-t2 text-base max-w-[460px] mx-auto leading-[1.75]">
              From resume audit to offer letter — NexSkill AI guides every step of your journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => (
              <Card key={f.title} hover className="!p-7">
                <div className="w-13 h-13 rounded-2xl bg-blue-50 flex items-center justify-center mb-5 w-[52px] h-[52px]">
                  <img src={f.icon} alt="" className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-[17px] mb-2 text-t1">{f.title}</h3>
                <p className="text-t2 text-[13.5px] leading-[1.75]">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-[5vw] bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <Badge color="blue">How It Works</Badge>
            <h2
              className="font-heading font-extrabold tracking-tight mt-3 text-t1"
              style={{ fontSize: 'clamp(26px,4vw,44px)' }}
            >
              Three steps to your <GradText>next role</GradText>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((s) => (
              <Card key={s.n} className="!p-0 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-[180px] object-cover" />
                <div className="p-5">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
                      style={{ background: 'linear-gradient(135deg,#2563eb,#0ea5e9)' }}
                    >
                      {s.n}
                    </div>
                    <h3 className="font-heading font-bold text-base text-t1">{s.title}</h3>
                  </div>
                  <p className="text-t2 text-[13.5px] leading-[1.7]">{s.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="py-24 px-[5vw]"
        style={{ background: 'linear-gradient(160deg,#f0f4ff,#f0f9ff)' }}
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <Badge color="blue">Success Stories</Badge>
            <h2
              className="font-heading font-extrabold tracking-tight mt-3 text-t1"
              style={{ fontSize: 'clamp(26px,4vw,44px)' }}
            >
              Engineers who <GradText>made the leap</GradText>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="!p-6">
                <div className="flex gap-1 mb-3.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-t2 text-sm leading-[1.75] mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-[13px] text-t1">{t.name}</div>
                    <div className="text-xs text-t3">{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-24 px-[5vw]"
        style={{ background: 'linear-gradient(135deg,#1e3a8a,#2563eb,#0284c7)' }}
      >
        <div className="max-w-[700px] mx-auto text-center">
          <h2
            className="font-heading font-extrabold text-white mb-3.5 tracking-tight"
            style={{ fontSize: 'clamp(26px,4vw,42px)' }}
          >
            Ready to accelerate your career?
          </h2>
          <p className="text-white/75 text-base mb-8 leading-[1.75]">
            Join 10,000+ engineers who used NexSkill AI to land roles at top companies.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/upload">
              <button
                className="px-7 py-3.5 rounded-lg font-semibold text-[15px] text-blue-600 bg-white transition-all hover:-translate-y-px"
                style={{ boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
              >
                Get Started for Free
              </button>
            </Link>
            <Link to="/pricing">
              <button className="px-7 py-3.5 rounded-lg font-semibold text-[15px] text-white border border-white/30 bg-transparent hover:bg-white/10 transition-all">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-14 px-[5vw] bg-white border-t border-[rgba(0,0,0,0.08)]">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center flex-wrap gap-5">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg text-white flex items-center justify-center font-bold text-sm"
              style={{ background: 'linear-gradient(135deg,#2563eb,#0ea5e9)' }}
            >
              N
            </div>
            <span className="font-bold text-base">NexSkill AI</span>
          </div>
          <div className="text-t3 text-[13px]">© 2026 NexSkill AI. All rights reserved.</div>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Support'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-t2 text-[13px] no-underline hover:text-t1">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
