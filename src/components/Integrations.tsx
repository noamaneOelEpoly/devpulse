export default function Integrations() {
  const integrations = [
    { name: 'GitHub', icon: '⚡' },
    { name: 'GitLab', icon: '🦊' },
    { name: 'Bitbucket', icon: '🪣' },
    { name: 'Jira', icon: '📋' },
    { name: 'Slack', icon: '💬' },
    { name: 'Linear', icon: '⚡' },
    { name: 'VS Code', icon: '💻' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Vercel', icon: '▲' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Datadog', icon: '📊' },
    { name: 'PagerDuty', icon: '🔔' },
  ];

  return (
    <section id="integrations" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Integrates with your <span className="text-neon">entire stack</span>
          </h2>
          <p className="text-dark-200 text-lg max-w-2xl mx-auto">
            One-click connections to the tools your team already uses. No migration needed.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {integrations.map((int) => (
            <div
              key={int.name}
              className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-4 flex flex-col items-center gap-2 card-hover group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{int.icon}</span>
              <span className="text-xs font-mono text-dark-200 group-hover:text-neon transition-colors">
                {int.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
