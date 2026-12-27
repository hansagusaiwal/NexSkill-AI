import { Link } from 'react-router-dom';
import { GradText, Badge, Card, PrimaryBtn, OutlineBtn } from '../components/UI';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    color: 'default',
    features: ['1 resume analysis', 'Basic roadmap', 'Community access'],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/ month',
    color: 'blue',
    features: ['Unlimited analyses', 'Full roadmap', 'Company-specific prep', 'Priority support'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Teams',
    price: '$49',
    period: '/ month',
    color: 'gold',
    features: ['Everything in Pro', '5 team seats', 'Team analytics', 'Dedicated CSM'],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-[66px] bg-bg">
      <section className="py-28 px-[5vw]">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-14">
            <Badge color="blue">Pricing</Badge>
            <h2
              className="font-heading font-extrabold tracking-tight mt-3 mb-3"
              style={{ fontSize: 'clamp(26px,4vw,44px)' }}
            >
              Simple, <GradText>transparent pricing</GradText>
            </h2>
            <p className="text-t2 text-base max-w-[440px] mx-auto">Start free. Upgrade when you're ready.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative bg-white rounded-2xl p-8 shadow-card transition-all duration-200
                  ${p.popular ? 'border-2 border-blue-600 shadow-card-lg -mt-2' : 'border border-[rgba(0,0,0,0.08)]'}`}
              >
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge color="blue">Most Popular</Badge>
                  </div>
                )}
                <div className="mb-6">
                  <div className="font-heading font-bold text-lg mb-2">{p.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading font-extrabold text-4xl">{p.price}</span>
                    <span className="text-t3 text-sm">{p.period}</span>
                  </div>
                </div>
                <div className="space-y-2.5 mb-7">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <span className="text-emerald-500 text-sm font-bold">✓</span>
                      <span className="text-sm text-t2">{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/upload">
                  {p.popular
                    ? <PrimaryBtn block>{p.cta}</PrimaryBtn>
                    : <OutlineBtn block>{p.cta}</OutlineBtn>
                  }
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
