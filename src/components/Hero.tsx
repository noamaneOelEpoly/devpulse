import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const miniData = [
  { d: 'M', v: 42 }, { d: 'T', v: 56 }, { d: 'W', v: 38 },
  { d: 'T', v: 67 }, { d: 'F', v: 51 }, { d: 'S', v: 73 },
  { d: 'S', v: 45 },
];

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Copy */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-neon/20 bg-neon/5 text-neon text-sm font-mono">
              <Zap className="w-3.5 h-3.5" />
              <span>v2.14 — Now with AI insights</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Your code.{' '}
              <span className="text-neon glow-text">Measured.</span>
              <br />
              Your team.{' '}
              <span className="text-neon glow-text">Amplified.</span>
            </h1>

            <p className="text-lg text-dark-200 mb-8 max-w-lg leading-relaxed">
              DevPulse tracks commits, reviews, deployments, and code quality in real-time.
              Turn your GitHub activity into actionable insights that make teams ship faster.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 gradient-neon text-dark-900 font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg shadow-neon/20"
              >
                Try Live Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3 border border-dark-500 text-dark-100 rounded-lg hover:border-neon/30 hover:text-neon transition-all"
              >
                <Terminal className="w-4 h-4" />
                Learn More
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10 text-sm text-dark-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse-slow" />
                <span>12k+ developers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse-slow" />
                <span>2M+ commits tracked</span>
              </div>
            </div>
          </div>

          {/* Right side - Mini dashboard preview */}
          <div className="relative animate-float">
            <div className="bg-dark-800 rounded-2xl border border-dark-600 p-6 glow-box">
              {/* Title bar */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-xs font-mono text-dark-300">devpulse — dashboard</span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Commits', value: '1,247', change: '+12%' },
                  { label: 'PRs Merged', value: '89', change: '+8%' },
                  { label: 'Score', value: '94.2', change: '+3%' },
                ].map((s) => (
                  <div key={s.label} className="bg-dark-700 rounded-lg p-3">
                    <div className="text-xs text-dark-300 font-mono">{s.label}</div>
                    <div className="text-xl font-bold text-white mt-1">{s.value}</div>
                    <div className="text-xs text-neon mt-1">{s.change}</div>
                  </div>
                ))}
              </div>

              {/* Mini chart */}
              <div className="bg-dark-700 rounded-lg p-3">
                <div className="text-xs text-dark-300 font-mono mb-2">This Week</div>
                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={miniData}>
                    <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ background: '#1a1a25', border: '1px solid #2a2a38', borderRadius: '8px', fontSize: '12px' }}
                      labelStyle={{ color: '#c0c0d0' }}
                      itemStyle={{ color: '#39ff14' }}
                    />
                    <Bar dataKey="v" fill="#39ff14" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-3 -right-3 bg-neon text-dark-900 text-xs font-bold font-mono px-3 py-1.5 rounded-full shadow-lg shadow-neon/30">
              LIVE DATA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
