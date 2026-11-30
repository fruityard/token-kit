export const roles = ['Research', 'Product design', 'Product', 'Engineering'] as const;
export const stages = ['Discover', 'Define', 'Develop', 'Deliver'] as const;

export type Role = (typeof roles)[number];
export type Stage = (typeof stages)[number];

export interface Case {
  id: string;
  title: string;
  line: string;
  roles: Role[];
  stages: Stage[];
  when: string;
  private?: boolean;
}

/** Public case studies from tonymarrom.com (the private venture is never named). */
export const cases: Case[] = [
  {
    id: '05b',
    title: 'Room Fit Review: finding the problem nobody was measuring',
    line: 'Five booking sites reviewed against six needs students named. None let them check a room fits.',
    roles: ['Research', 'Product'],
    stages: ['Define'],
    when: 'Nov 2026',
  },
  {
    id: '10',
    title: 'Redesigning tonymarrom.com: doors and a work map',
    line: 'From one long scroll to four doors, then the design system it runs on.',
    roles: ['Product design', 'Engineering'],
    stages: ['Define', 'Develop', 'Deliver'],
    when: 'Nov 2026',
  },
  {
    id: '09g',
    title: 'Fruityard v5: the system that caught three colour failures',
    line: 'Tokens and components showed the light-mode button failed AA, fixed before launch.',
    roles: ['Product design', 'Engineering'],
    stages: ['Develop', 'Deliver'],
    when: 'Nov 2026',
  },
  {
    id: '09a',
    title: 'Fruityard Studio: four ways in became three',
    line: 'Mapped a founder\'s path through the offer and cut what overlapped.',
    roles: ['Product', 'Product design'],
    stages: ['Define', 'Develop'],
    when: '2024 – 2026',
  },
  {
    id: '08',
    title: 'Skate.: when fans built what was promised',
    line: 'Players praise the skating and reject what is built around it. A scorecard of how the publisher manages innovation, and five changes.',
    roles: ['Research'],
    stages: ['Discover', 'Define'],
    when: '2025 – 2026',
  },
  {
    id: 'pv',
    title: 'A marketplace platform, run like an internal product team',
    line: 'Backlog to tested releases: checkout, store sync in about five seconds, statements.',
    roles: ['Product', 'Engineering'],
    stages: ['Develop', 'Deliver'],
    when: '2026',
    private: true,
  },
];
