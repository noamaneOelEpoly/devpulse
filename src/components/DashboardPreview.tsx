import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line,
} from 'recharts';
import { commitData, languageData, weeklyProductivity } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-dark-500 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-dark-100 font-mono mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            A dashboard that{' '}
            <span className="text-neon">developers actually love</span>
          </h2>
          <p className="text-dark-200 text-lg max-w-2xl mx-auto mb-6">
            Built by devs, for devs. Every chart is interactive. Every metric is actionable.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-neon hover:underline font-medium"
          >
            Open full interactive demo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Commit Frequency */}
          <div className="lg:col-span-2 bg-dark-800/60 backdrop-blur-sm border border-dark-600/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-sm text-dark-200">Commit Frequency</h3>
              <span className="text-xs text-neon font-mono bg-neon/10 px-2 py-1 rounded">Last 12 weeks</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={commitData}>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="commits" fill="#39ff14" radius={[4, 4, 0, 0]} name="Commits" />
                <Bar dataKey="prs" fill="#39ff1466" radius={[4, 4, 0, 0]} name="PRs" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Language Breakdown */}
          <div className="bg-dark-800/60 backdrop-blur-sm border border-dark-600/50 rounded-xl p-6">
            <h3 className="font-mono text-sm text-dark-200 mb-4">Languages</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={languageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {languageData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {languageData.slice(0, 4).map((l) => (
                <div key={l.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                    <span className="text-dark-200">{l.name}</span>
                  </div>
                  <span className="text-dark-100 font-mono">{l.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Productivity Score */}
          <div className="lg:col-span-3 bg-dark-800/60 backdrop-blur-sm border border-dark-600/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-sm text-dark-200">Productivity Score — Weekly Trend</h3>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-neon inline-block rounded" /> Score</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-dark-400 inline-block rounded" /> Lines Added</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyProductivity}>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#39ff14"
                  strokeWidth={2.5}
                  dot={{ fill: '#39ff14', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#39ff14', stroke: '#0a0a0f', strokeWidth: 2 }}
                  name="Score"
                />
                <Line
                  type="monotone"
                  dataKey="linesAdded"
                  stroke="#3a3a4a"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                  name="Lines Added"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
