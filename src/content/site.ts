import type { Resume } from '../types'

// Update content here, then push. GitHub Actions rebuilds and deploys.
export const resume: Resume = {
  name: 'Alex Johnson',
  title: 'Full-stack Developer',
  tagline: 'Problem solving, from idea to production.',
  location: 'Whanganui, NZ - Remote',
  intro: `Enjoy to code and solve problems, happy working with visonaries and stakeholders to bring ideas to life.`,
  stats: [
    { label: 'Years building', value: '8+' },
    // { label: 'Products shipped', value: '24' },
    // { label: 'Open-source stars', value: '1.2k' },
  ],
  skills: [
    {
      category: 'Languages',
      skills: [
        { name: 'Python', level: 5 },
        { name: 'SQL', level: 5 },
        { name: 'Javascript', level: 4 },
        { name: 'PHP', level: 2 },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 1 },
        { name: 'Vue', level: 2 },
        { name: 'CSS', level: 4 },
      ],
    },
    {
      category: 'Backend & Infra',
      skills: [
        { name: 'Node.js', level: 2 },
        { name: 'PostgreSQL', level: 5 },
        { name: 'Odoo / Django', level: 5 },
        { name: 'Python', level: 5 },
      ],
    },
  ],
  experience: [
    {
      role: 'Senior Software Developer',
      company: 'Newtech Bathroomware',
      period: '2018 — Now',
      summary: 'General SME and implemeter of impossible tasks.',
      highlights: [
      'Roadmapping and developing workflows and features for the company ERP system, mentoring and working with other developers,', 
      'approving merge requests and giving guidance on implementations.', 
      'A number of large intergration tasks for new manufacturing equipment.' 

      ],
    },
    {
      role: 'Software Developer and Data Analyst',
      company: 'Amtech Medical',
      period: '2018 — 2021',
      summary: 'Reporting, data extraction, cleaning and EPR improvements.',
      highlights: [
        'Creating reports, developing features for the company ERP system,',
        'working on and leading a number of large data migrations and integrations',
      ],
    },
    {
      role: 'Customer Service Team Leader',
      company: 'Trade Me',
      period: '2016 — 2018',
      summary: 'Customer Service and Escalation.',
      highlights: [
        'Leading a team of customer service agents', 
        'reviewing performance', 
        'developing and assessing KPI', 
        'rostering and handling escalations',
      ],
    },
  ],
  contact: [
    { label: 'Email', href: 'mailto:mr.hyperbole@gmail.com', value: 'mr.hyperbole<at>gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alex-johnson-9a9b88155/', value: 'in/alexjohnson' },
    { label: 'Phone', href: '', value: '022 044 7459' },
  ],
  footer: 'Designed & built with Three.js.',
}