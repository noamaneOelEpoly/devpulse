import { GitBranch, BarChart3, Users, ShieldCheck, Zap, Code2 } from 'lucide-react';

const features = [
  {
    icon: GitBranch,
    title: 'GitHub Integration',
    description: 'Seamless OAuth connect. We sync repos, commits, PRs, reviews, and issues — all in real-time via webhooks.',
  },
  {
    icon: BarChart3,
    title: 'Commit Analytics',
    description: 'Visualize commit frequency, code churn, and contribution patterns across your entire org with drill-down timelines.',
  },
  {
    icon: Users,
    title: 'Team Insights',
    description: 'Understand velocity, review bottlenecks, and individual contributions. No micromanagement — just data.',
  },
  {
    icon: ShieldCheck,
    title: 'Code Quality',
    description: 'Track test coverage, duplication, tech debt ratio, and build success rate. Set quality gates that block merges.',
  },
  {
    icon: Zap,
    title: 'AI-Powered Alerts',
    description: 'Get notified about burnout patterns, deploy risks, and anomalous commit behavior before they become problems.',
  },
  {
    icon: Code2,
    title: 'Language Breakdown',
    description: 'See your stack evolve over time. Track language adoption, migration progress, and framework usage across repos.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything you need to{' '}
            <span className="text-neon">ship better code</span>
          </h2>
          <p className="text-dark-200 text-lg max-w-2xl mx-auto">
            From individual contributor metrics to org-wide analytics. DevPulse gives you the complete picture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="bg-dark-800/60 backdrop-blur-sm border border-dark-600/50 rounded-xl p-6 card-hover group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-neon/10 border border-neon/20 flex items-center justify-center mb-4 group-hover:bg-neon/20 transition-colors">
                <f.icon className="w-6 h-6 text-neon" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-mono">{f.title}</h3>
              <p className="text-dark-200 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
