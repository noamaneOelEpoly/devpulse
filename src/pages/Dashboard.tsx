import { Link } from 'react-router-dom';
import {
  Activity, ArrowLeft, GitCommit, GitPullRequest, Eye, Rocket,
  Bug, TrendingUp, TrendingDown, Flame, Code2, Clock, Users,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line, Area, AreaChart,
  RadialBarChart, RadialBar,
} from 'recharts';
import {
  commitData, languageData, productivityData, weeklyProductivity,
  recentActivity, teamMembers, codeQualityData, heatmapData,
} from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-dark-500 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-dark-100 font-mono mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || p.fill }} className="font-medium">
          {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
};

const activityIcons: Record<string, typeof GitCommit> = {
  commit: GitCommit,
  pr: GitPullRequest,
  review: Eye,
  issue: Bug,
  deploy: Rocket,
};

const activityColors: Record<string, string> = {
  commit: '#39ff14',
  pr: '#3178c6',
  review: '#f59e0b',
  issue: '#ef4444',
  deploy: '#8b5cf6',
};

const statCards = [
  { label: 'Total Commits', value: '1,247', change: '+12.3%', up: true, icon: GitCommit },
  { label: 'PRs Merged', value: '89', change: '+8.1%', up: true, icon: GitPullRequest },
  { label: 'Avg Review Time', value: '3.2h', change: '-15.4%', up: false, icon: Clock },
  { label: 'Active Contributors', value: '24', change: '+2', up: true, icon: Users },
];

const gaugeData = [{ name: 'Score', value: 94.2, fill: '#39ff14' }];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-dark-900 bg-grid">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-dark-600/50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-dark-300 hover:text-neon transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
            <div className="h-5 w-px bg-dark-600" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg gradient-neon flex items-center justify-center">
                <Activity className="w-4 h-4 text-dark-900" />
              </div>
              <span className="font-mono font-bold text-white">DevPulse</span>
              <span className="text-xs text-dark-400 font-mono bg-dark-700 px-2 py-0.5 rounded">DEMO</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-dark-400">Last sync: 2 min ago</span>
            <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((s) => (
            <div key={s.label} className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-4 card-hover">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-dark-300">{s.label}</span>
                <s.icon className="w-4 h-4 text-dark-400" />
              </div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className={`text-xs font-mono mt-1 flex items-center gap-1 ${s.up ? 'text-neon' : 'text-cyan-400'}`}>
                {s.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {s.change}
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Commit Frequency - Large */}
          <div className="lg:col-span-2 bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-sm text-dark-200 font-medium">Commit Frequency</h3>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-neon inline-block" /> Commits</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-neon/40 inline-block" /> PRs</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={commitData} barCategoryGap="20%">
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(57, 255, 20, 0.05)' }} />
                <Bar dataKey="commits" fill="#39ff14" radius={[4, 4, 0, 0]} name="Commits" animationDuration={1200} />
                <Bar dataKey="prs" fill="rgba(57, 255, 20, 0.35)" radius={[4, 4, 0, 0]} name="PRs" animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Productivity Gauge + Languages */}
          <div className="space-y-6">
            {/* Gauge */}
            <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
              <h3 className="font-mono text-sm text-dark-200 font-medium mb-2">Productivity Score</h3>
              <div className="flex items-center justify-center">
                <RadialBarChart
                  width={180}
                  height={140}
                  cx="50%"
                  cy="65%"
                  innerRadius="70%"
                  outerRadius="100%"
                  startAngle={180}
                  endAngle={0}
                  data={gaugeData}
                  barSize={12}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={6}
                    animationDuration={1500}
                    background={{ fill: '#1a1a25' }}
                  />
                </RadialBarChart>
              </div>
              <div className="text-center -mt-4">
                <span className="text-3xl font-bold text-neon glow-text">94.2</span>
                <span className="text-dark-400 text-sm ml-1">/ 100</span>
              </div>
              <p className="text-center text-xs text-dark-300 mt-1">Top 5% of tracked teams</p>
            </div>

            {/* Language Donut */}
            <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
              <h3 className="font-mono text-sm text-dark-200 font-medium mb-3">Languages</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={languageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={68}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1200}
                  >
                    {languageData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                {languageData.map((l) => (
                  <div key={l.name} className="flex items-center gap-1.5 text-xs">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: l.color }} />
                    <span className="text-dark-300 truncate">{l.name}</span>
                    <span className="text-dark-100 font-mono ml-auto">{l.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Productivity Trend */}
          <div className="lg:col-span-2 bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-sm text-dark-200 font-medium">Weekly Productivity & Output</h3>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-neon inline-block rounded" /> Score</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-400/50 inline-block rounded" /> Lines</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={weeklyProductivity}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39ff14" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="linesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="linesAdded"
                  stroke="#34d399"
                  strokeWidth={1.5}
                  fill="url(#linesGradient)"
                  name="Lines Added"
                  animationDuration={1400}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="score"
                  stroke="#39ff14"
                  strokeWidth={2.5}
                  fill="url(#scoreGradient)"
                  dot={{ fill: '#39ff14', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#39ff14', stroke: '#0a0a0f', strokeWidth: 2 }}
                  name="Score"
                  animationDuration={1200}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Pattern */}
          <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <h3 className="font-mono text-sm text-dark-200 font-medium mb-4">Daily Productivity Pattern</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={productivityData}>
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5a5a6e' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="avgScore"
                  stroke="#3a3a4a"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                  name="Team Avg"
                  animationDuration={1400}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#39ff14"
                  strokeWidth={2.5}
                  dot={{ fill: '#39ff14', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#39ff14', stroke: '#0a0a0f', strokeWidth: 2 }}
                  name="Your Score"
                  animationDuration={1200}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Third Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Activity Feed */}
          <div className="lg:col-span-1 bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <h3 className="font-mono text-sm text-dark-200 font-medium mb-4">Recent Activity</h3>
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {recentActivity.map((a) => {
                const Icon = activityIcons[a.type] || GitCommit;
                return (
                  <div key={a.id} className="flex gap-3 group">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: activityColors[a.type] + '15', border: `1px solid ${activityColors[a.type]}30` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: activityColors[a.type] }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-dark-100 leading-snug truncate group-hover:text-white transition-colors">
                        {a.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-dark-400">
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
                          style={{ backgroundColor: activityColors[a.type] + '20', color: activityColors[a.type] }}
                        >
                          {a.avatar[0]}
                        </div>
                        <span>{a.author}</span>
                        <span>·</span>
                        <span className="font-mono">{a.repo}</span>
                        <span>·</span>
                        <span>{a.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Code Quality */}
          <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <h3 className="font-mono text-sm text-dark-200 font-medium mb-4">Code Quality</h3>
            <div className="space-y-4">
              {codeQualityData.map((q) => {
                const isGood = q.trend === 'up' ? q.value >= q.target : q.value <= q.target;
                const pct = q.metric === 'Test Coverage' || q.metric === 'Build Success Rate'
                  ? q.value
                  : Math.min(100, (q.value / q.target) * 100);
                return (
                  <div key={q.metric}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-dark-200">{q.metric}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono text-white font-medium">
                          {q.value}{q.metric.includes('Rate') || q.metric.includes('Coverage') ? '%' : q.metric.includes('Time') ? 'h' : q.metric.includes('Freq') ? '/wk' : '%'}
                        </span>
                        {q.trend === 'up' ? (
                          <TrendingUp className={`w-3 h-3 ${isGood ? 'text-neon' : 'text-red-400'}`} />
                        ) : (
                          <TrendingDown className={`w-3 h-3 ${isGood ? 'text-neon' : 'text-red-400'}`} />
                        )}
                      </div>
                    </div>
                    <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${Math.min(100, pct)}%`,
                          background: isGood
                            ? 'linear-gradient(90deg, #39ff14, #00ff88)'
                            : 'linear-gradient(90deg, #f59e0b, #ef4444)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Team Leaderboard */}
          <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5">
            <h3 className="font-mono text-sm text-dark-200 font-medium mb-4">Team Leaderboard</h3>
            <div className="space-y-3">
              {teamMembers.map((m, i) => (
                <div key={m.name} className="flex items-center gap-3 group">
                  <span className="text-xs font-mono text-dark-400 w-4">{i + 1}</span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-neon/10 text-neon border border-neon/20"
                  >
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dark-100 font-medium group-hover:text-white transition-colors">
                      {m.name}
                    </div>
                    <div className="text-xs text-dark-400">{m.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono text-neon font-medium">{m.score}</div>
                    <div className="text-xs text-dark-400 flex items-center gap-1">
                      <Flame className="w-3 h-3 text-orange-400" />
                      {m.streak}d
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contribution Heatmap */}
        <div className="bg-dark-800/60 border border-dark-600/50 rounded-xl p-5 mb-6">
          <h3 className="font-mono text-sm text-dark-200 font-medium mb-4">Contribution Heatmap — Last 12 Months</h3>
          <div className="overflow-x-auto">
            <div className="flex gap-[3px] min-w-[700px]">
              {heatmapData.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((val, di) => {
                    const opacity = val === 0 ? 0.05 : Math.min(0.15 + val * 0.12, 1);
                    return (
                      <div
                        key={di}
                        className="w-[11px] h-[11px] rounded-[2px] transition-colors hover:ring-1 hover:ring-neon/50"
                        style={{ backgroundColor: `rgba(57, 255, 20, ${opacity})` }}
                        title={`${val} contributions`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs text-dark-400">
            <span>Less</span>
            {[0.05, 0.2, 0.4, 0.6, 0.9].map((o, i) => (
              <div
                key={i}
                className="w-[11px] h-[11px] rounded-[2px]"
                style={{ backgroundColor: `rgba(57, 255, 20, ${o})` }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </main>
    </div>
  );
}
