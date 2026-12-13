// Every fact here comes from the résumé or from the project repositories.
export const films = [
  { f: 'tw-assess', kind: 'Full-stack · React, NestJS, PostgreSQL', t: 'TripWatch', d: 'Checks eight public data sources and returns one verdict on whether a U.S. trip will be disrupted.', url: 'https://tripwatch-pi.vercel.app' },
  { f: 'gw-fleet', kind: 'IoT · NestJS, Socket.IO, React', t: 'Protocol Gateway', d: 'A control plane for simulated devices speaking MQTT, TCP, UDP, HTTP and WebSocket.' },
  { f: 'game', kind: 'Realtime game · NestJS, React', t: 'Indian Business', d: 'A multiplayer board game with rooms, bots, property deals and a live activity log.' },
  { f: 'tw-drive', kind: 'TripWatch · Route engine', t: 'Drive mode', d: 'Weather checkpoints along the road, each dated by when the driver reaches it.', url: 'https://tripwatch-pi.vercel.app' },
  { f: 'gw-feed', kind: 'Protocol Gateway · Realtime', t: 'Ingress and egress, live', d: 'Every message in or out of the gateway, streamed to the dashboard as it happens.' },
  { f: 'tw-ops', kind: 'TripWatch · Operations', t: 'Ops dashboard', d: 'Every upcoming trip in one place, sorted by risk, with demo travellers.', url: 'https://tripwatch-pi.vercel.app' },
  { f: 'sudoku', kind: 'Algorithms · TypeScript', t: 'Sudoku solver', d: 'Object-oriented design with backtracking-based constraint satisfaction.', url: 'https://github.com/vaishnavivelraj/sudoku' },
  { f: 'tw-guide', kind: 'TripWatch · Product guide', t: 'How it works', d: 'An animated guide that explains the rules engine to people who do not write code.', url: 'https://tripwatch-pi.vercel.app' },
];

export const projects = [
  { tab: 'Notification Platform', kind: 'IoT platform · HASH8', t: 'IoT Notification Platform', hook: 'Fewer alerts, and each one worth reading.', url: 'notifications / illustration',
    beats: ['Field devices raise the same alarm again and again. Duplicates, flip-flops and false positives bury the one alert that matters.',
      'An end-to-end pipeline on Temporal and NestJS: thresholds, rate limiting, anomaly detection, deduplication and multi-signal correlation.',
      'Alerts arrive classified by severity and climb a configurable escalation ladder, with quiet hours, templates and roles for each organisation.'],
    stack: 'Temporal · NestJS · InfluxDB · Mailgun · Twilio' },
  { tab: 'Device Gateway', kind: 'Protocol engineering · HASH8', t: 'Device Gateway', hook: 'Any protocol in, one readable message out.', url: 'gateway / illustration',
    beats: ['Devices speak MQTT, TCP and UDP, each with its own byte layout. When a parser is wrong, the original message is usually gone.',
      'One gateway that fetches, decodes and processes all three, storing the raw payload in MongoDB beside its decoded output.',
      'Device data lands with 95% delivery reliability, and any message can be replayed or decoded again after a parser change.'],
    stack: 'MQTT · TCP · UDP · MongoDB · Temporal' },
  { tab: 'OEM Mail Pipeline', kind: 'Cloud infrastructure · HASH8', t: 'OEM Mail Pipeline', hook: 'Encrypted from the first byte to the last.', url: 'infrastructure / illustration',
    beats: ['Manufacturer mail had to reach the backend safely, but the organisation’s encryption policy denied every upload to S3.',
      'SES receipt rules, a KMS-encrypted bucket and SSM parameters as Terraform, with Cloudflare DNS and least-privilege IAM reads.',
      'Delivery was verified end to end, through to backend processing. Both fixes shipped through code review with plan and apply.'],
    stack: 'Terraform · AWS SES · S3 · KMS · IAM · Cloudflare' },
];

export const skills = {
  k: ['TypeScript', 'JavaScript', 'Java', 'SQL', 'Bash', 'Node.js', 'NestJS', 'REST APIs', 'Micro- services', 'System Design', 'Temporal', 'HTML', 'CSS'],
  b: ['AWS', 'Azure', 'Terraform', 'Docker', 'GitHub Actions', 'Kubernetes PoC', 'Linux', 'IAM', 'KMS', 'SES', 'S3', 'Cloud- Watch', 'Event Hub', 'VPN Gateway', 'Network Design'],
  w: ['MQTT', 'TCP', 'UDP', 'MongoDB', 'Redis', 'InfluxDB', 'PostgreSQL', 'Neo4j', 'Keycloak', 'OAuth2', 'MFA', 'Claude Code'],
};

export const journey = [
  { at: 2018.45, y: '2018', per: '2018 – 2021', t: 'B.Sc. Chemistry', pl: 'Nazareth Margoschis College', d: 'Where it began: lab work, evidence and careful method.' },
  { at: 2020.5, y: '2020', per: '2020 – 2021', t: 'Vice-Chairperson', pl: 'Nazareth Margoschis College', d: 'Student leadership alongside the degree.' },
  { at: 2021.37, y: '2021', per: 'May 2021', t: 'Graduated, ranked 18th', pl: 'University examination, 2018 – 2021', d: 'Finished the B.Sc. with a CGPA of 9.66.' },
  { at: 2023.37, y: '2023', per: 'May 2023', t: 'M.Sc. Chemistry', pl: 'Manonmaniam Sundaranar University', d: 'Completed with a CGPA of 8.27, then turned to software.' },
  { at: 2023.62, y: '2023', per: 'August 2023 – February 2024', t: 'Software Engineer Trainee', pl: 'HASH8', d: 'Automated cloud deployment with Terraform and cut provisioning time by 40%.' },
  { at: 2024.2, y: '2024', per: 'March 2024 – Present', t: 'Software Engineer II', pl: 'HASH8', d: 'Backend services, protocol gateways, cloud infrastructure and network architecture for an IoT platform.' },
  { at: 2025.45, y: '2025', per: 'June 2025 – Present', t: 'Master of Computer Applications', pl: 'SRM University (Online), Chennai', d: 'Studying the theory while shipping the practice.' },
  { at: 2026.72, y: '2026', per: 'September 2026', t: 'Generative AI Leader', pl: 'Google Launchpad for Women, APAC', d: 'Google Cloud’s programme on putting generative AI to work.' },
  { at: 2026.98, y: 'Next', per: 'What’s next', t: 'Larger systems, quieter alerts', pl: 'Backend, IoT and cloud', d: 'Completing the MCA, and building platforms that stay calm at scale.' },
];

export const wins = [
  { n: 9.66, dp: 2, c: 'CGPA, B.Sc. Chemistry', s: 'Nazareth Margoschis College · 2021' },
  { n: 18, suf: 'th', c: 'Rank in the university examination', s: 'Undergraduate · 2018 – 2021' },
  { n: 99, suf: '%', c: 'Fewer unauthorised access attempts', s: 'Keycloak and MFA · HASH8' },
  { n: 40, suf: '%', c: 'Better orchestration reliability and scalability', s: 'Temporal microservices · HASH8' },
  { n: 25, suf: '%', c: 'Higher platform reliability', s: 'CloudWatch observability · HASH8' },
  { n: 100, suf: 'k', c: 'Device scale of the message flow I documented', s: 'Dev, staging, production · HASH8' },
];

export const papers = [
  ['Generative AI Leader, Launchpad for Women [APAC]', 'Google Cloud · Sep 2026'],
  ['Data Analytics and Visualization Job Simulation', 'Accenture North America, Forage · Mar 2024'],
  ['M.Sc. Chemistry', 'Manonmaniam Sundaranar University · 2023'],
  ['B.Sc. Chemistry', 'Nazareth Margoschis College · 2021'],
];
