import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'omnilog',
    title: 'OmniLog',
    description:
      'Privacy-first log analytics that runs 100% in your browser. Parse and visualize NGINX, Apache, UFW & Syslog files up to 100 GB — zero uploads, zero telemetry.',
    image: '/assets/omnilog.webp',
    alt: 'Screenshot of the OmniLog home page with its drag-and-drop log file drop zone',
    stack: [
      'React 19',
      'TypeScript 6',
      'Vite 8',
      'React Router 6',
      'Chart.js 4',
      'TanStack Virtual',
      'Bootstrap 5.3',
      'Workbox PWA',
      'IndexedDB',
    ],
    repo: 'https://github.com/helouism/omnilog',
    demo: 'https://omnilog.my.id',
  },
];
