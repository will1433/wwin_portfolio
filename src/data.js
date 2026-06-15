export const PROFILE = {
  name: 'William Win',
  firstName: 'William',
  lastName: 'Win',
  title: 'Information Systems & IT Support',
  tagline:
    'Information Systems student at UMBC building a foundation in networking, cloud, and end-user support — currently pursuing CompTIA Network+ and AWS certifications.',
  location: 'Maryland, USA',
  email: 'williamwin094@gmail.com',
  phone: '+1 (443) 425-4375',
  resumeUrl: '/resume.pdf',
  status: 'Open to entry-level IT roles',
  socials: {
    github: 'https://github.com/will1433',
    linkedin: 'https://www.linkedin.com/in/william-win-8858b925a/',
  },
  meta: [
    { label: 'Location', value: 'Maryland, USA' },
    { label: 'Education', value: 'B.S. Information Systems, UMBC' },
    { label: 'Focus', value: 'IT Support · Networking · Cloud' },
    { label: 'Status', value: 'Open to opportunities' },
  ],
};

export const SKILLS = [
  { group: 'Operating Systems', items: ['Windows 7–11', 'macOS', 'Linux', 'Android'] },
  { group: 'Networking', items: ['DNS', 'DHCP', 'TCP/IP', 'VPN', 'LAN/WAN', 'Cisco'] },
  { group: 'Cloud & Industry Tools', items: ['Azure', 'Microsoft 365', 'Active Directory', 'Jira', 'ServiceNow'] },
  { group: 'Programming & Web', items: ['Python', 'Java', 'SQL', 'Bash', 'HTML', 'CSS', 'Accessibility'] },
  { group: 'Tooling', items: ['Git / GitHub', 'Wireshark', 'Postman', 'Docker'] },
];

export const PROJECTS = [
  {
    title: 'School Event Management System',
    blurb:
      'Full-stack web app for managing school events — create, edit, and delete events through an admin dashboard. Containerized with Docker and deployed via a GitHub Actions CI/CD workflow.',
    tech: ['PHP', 'Docker', 'GitHub Actions', 'MySQL'],
    link: 'https://github.com/will1433/event',
  },
  {
    title: "Conway's Game of Life",
    blurb:
      'Java implementation of the classic cellular automaton. Demonstrates object-oriented design and algorithmic thinking through a grid-based simulation of cell birth, survival, and death.',
    tech: ['Java', 'OOP'],
    link: 'https://github.com/will1433/Game-of-Life',
  },
];

export const EDUCATION = [
  {
    school: 'University of Maryland, Baltimore County',
    program: 'B.S. in Information Systems',
    time: '2025',
    note: 'Expected graduation',
  },
  {
    school: 'Community College of Baltimore County',
    program: 'A.A.S. in Information Technology',
    time: '2022',
    note: 'Completed',
  },
];

export const CERTIFICATIONS = [
  { name: 'CompTIA Network+', issuer: 'CompTIA', time: '2025', note: 'In progress' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', time: '2025', note: 'In progress' },
];
