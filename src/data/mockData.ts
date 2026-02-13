export const commitData = [
  { week: 'Jan 6', commits: 42, prs: 8 },
  { week: 'Jan 13', commits: 56, prs: 12 },
  { week: 'Jan 20', commits: 38, prs: 6 },
  { week: 'Jan 27', commits: 67, prs: 15 },
  { week: 'Feb 3', commits: 51, prs: 10 },
  { week: 'Feb 10', commits: 73, prs: 18 },
  { week: 'Feb 17', commits: 45, prs: 9 },
  { week: 'Feb 24', commits: 82, prs: 21 },
  { week: 'Mar 3', commits: 59, prs: 14 },
  { week: 'Mar 10', commits: 91, prs: 23 },
  { week: 'Mar 17', commits: 64, prs: 16 },
  { week: 'Mar 24', commits: 78, prs: 19 },
];

export const languageData = [
  { name: 'TypeScript', value: 38, color: '#3178c6' },
  { name: 'Python', value: 24, color: '#3572A5' },
  { name: 'Go', value: 15, color: '#00ADD8' },
  { name: 'Rust', value: 12, color: '#dea584' },
  { name: 'JavaScript', value: 8, color: '#f7df1e' },
  { name: 'Other', value: 3, color: '#5a5a6e' },
];

export const productivityData = [
  { day: 'Mon', score: 72, avgScore: 65 },
  { day: 'Tue', score: 85, avgScore: 68 },
  { day: 'Wed', score: 78, avgScore: 70 },
  { day: 'Thu', score: 92, avgScore: 67 },
  { day: 'Fri', score: 68, avgScore: 63 },
  { day: 'Sat', score: 45, avgScore: 40 },
  { day: 'Sun', score: 38, avgScore: 35 },
];

export const weeklyProductivity = [
  { week: 'W1', score: 74, linesAdded: 2340, linesRemoved: 890 },
  { week: 'W2', score: 82, linesAdded: 3120, linesRemoved: 1250 },
  { week: 'W3', score: 69, linesAdded: 1890, linesRemoved: 670 },
  { week: 'W4', score: 88, linesAdded: 3560, linesRemoved: 1480 },
  { week: 'W5', score: 76, linesAdded: 2670, linesRemoved: 1020 },
  { week: 'W6', score: 91, linesAdded: 4230, linesRemoved: 1890 },
  { week: 'W7', score: 85, linesAdded: 3450, linesRemoved: 1340 },
  { week: 'W8', score: 94, linesAdded: 4780, linesRemoved: 2100 },
];

export const recentActivity = [
  {
    id: 1,
    type: 'commit' as const,
    message: 'feat: add real-time WebSocket notifications',
    repo: 'devpulse/api-server',
    author: 'Sarah Chen',
    avatar: 'SC',
    time: '2 minutes ago',
    branch: 'feature/ws-notifications',
  },
  {
    id: 2,
    type: 'pr' as const,
    message: 'refactor: migrate auth to OAuth 2.1 PKCE flow',
    repo: 'devpulse/auth-service',
    author: 'Marcus Rivera',
    avatar: 'MR',
    time: '18 minutes ago',
    branch: 'refactor/oauth-pkce',
  },
  {
    id: 3,
    type: 'review' as const,
    message: 'Approved: optimize GraphQL query batching',
    repo: 'devpulse/gateway',
    author: 'Yuki Tanaka',
    avatar: 'YT',
    time: '34 minutes ago',
    branch: 'perf/gql-batching',
  },
  {
    id: 4,
    type: 'issue' as const,
    message: 'bug: dashboard charts flicker on Firefox 121+',
    repo: 'devpulse/web-client',
    author: 'Alex Petrov',
    avatar: 'AP',
    time: '1 hour ago',
    branch: 'main',
  },
  {
    id: 5,
    type: 'deploy' as const,
    message: 'Production deploy v2.14.0 — 3 services updated',
    repo: 'devpulse/infra',
    author: 'CI Bot',
    avatar: 'CI',
    time: '1 hour ago',
    branch: 'main',
  },
  {
    id: 6,
    type: 'commit' as const,
    message: 'fix: handle edge case in timezone conversion',
    repo: 'devpulse/utils',
    author: 'Priya Sharma',
    avatar: 'PS',
    time: '2 hours ago',
    branch: 'fix/timezone-edge',
  },
  {
    id: 7,
    type: 'pr' as const,
    message: 'feat: implement team velocity tracking dashboard',
    repo: 'devpulse/web-client',
    author: 'Jordan Kim',
    avatar: 'JK',
    time: '3 hours ago',
    branch: 'feature/velocity-dash',
  },
  {
    id: 8,
    type: 'review' as const,
    message: 'Changes requested: add retry logic for API calls',
    repo: 'devpulse/sdk-node',
    author: 'Sarah Chen',
    avatar: 'SC',
    time: '4 hours ago',
    branch: 'feat/api-retry',
  },
];

export const teamMembers = [
  { name: 'Sarah Chen', role: 'Lead Engineer', commits: 234, streak: 14, score: 96 },
  { name: 'Marcus Rivera', role: 'Backend Dev', commits: 189, streak: 8, score: 91 },
  { name: 'Yuki Tanaka', role: 'Full Stack', commits: 201, streak: 21, score: 94 },
  { name: 'Alex Petrov', role: 'Frontend Dev', commits: 156, streak: 5, score: 87 },
  { name: 'Priya Sharma', role: 'DevOps', commits: 178, streak: 11, score: 92 },
];

export const codeQualityData = [
  { metric: 'Test Coverage', value: 87, target: 90, trend: 'up' as const },
  { metric: 'Code Duplication', value: 4.2, target: 5, trend: 'down' as const },
  { metric: 'Tech Debt Ratio', value: 8.1, target: 10, trend: 'down' as const },
  { metric: 'Avg PR Review Time', value: 3.2, target: 4, trend: 'down' as const },
  { metric: 'Build Success Rate', value: 96.8, target: 95, trend: 'up' as const },
  { metric: 'Deployment Freq', value: 4.5, target: 3, trend: 'up' as const },
];

export const heatmapData = Array.from({ length: 52 }, (_, weekIdx) =>
  Array.from({ length: 7 }, () => {
    const base = Math.sin(weekIdx / 8) * 3 + 4;
    return Math.max(0, Math.floor(base + (Math.random() - 0.3) * 6));
  })
);
