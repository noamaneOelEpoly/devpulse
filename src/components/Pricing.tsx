import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'For individual developers',
    features: [
      '1 GitHub account',
      '5 repositories',
      'Basic commit analytics',
      'Language breakdown',
      '7-day data retention',
      'Community support',
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/developer/mo',
    description: 'For teams that ship fast',
    features: [
      'Unlimited GitHub orgs',
      'Unlimited repositories',
      'Advanced analytics + AI insights',
      'Team velocity & health',
      'Code quality gates',
      'Slack & Jira integrations',
      '90-day data retention',
      'Priority support',
    ],
    cta: 'Start 14-day Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For engineering orgs at scale',
    features: [
      'Everything in Pro',
      'SSO / SAML',
      'Unlimited data retention',
      'Custom dashboards',
      'API access & webhooks',
      'Dedicated CSM',
      'On-prem deployment option',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple, <span className="text-neon">developer-friendly</span> pricing
          </h2>
          <p className="text-dark-200 text-lg max-w-2xl mx-auto">
            Start free. Scale when you're ready. No credit card required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 card-hover ${
                plan.highlighted
                  ? 'bg-dark-800 border-2 border-neon/40 glow-box'
                  : 'bg-dark-800/60 border border-dark-600/50'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neon text-dark-900 text-xs font-bold font-mono px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-mono text-lg text-white font-bold">{plan.name}</h3>
                <p className="text-dark-300 text-sm mt-1">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-dark-300 text-sm ml-1">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-neon mt-0.5 shrink-0" />
                    <span className="text-dark-200">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-2.5 rounded-lg font-medium text-sm transition-all ${
                  plan.highlighted
                    ? 'gradient-neon text-dark-900 hover:opacity-90 shadow-lg shadow-neon/20'
                    : 'border border-dark-500 text-dark-100 hover:border-neon/30 hover:text-neon'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
