import type { Link } from './types'

export const profile = {
  firstName: 'Antra',
  lastName: 'Kumari',
  role: 'MBA student, data analyst and product builder',
  location: 'Chandigarh, India',
  headline: 'I build the products I want to manage.',
  intro:
    'MBA student at Chandigarh University with a BBA in HR Management. I turn messy data into dashboards people use, and I build my own apps to learn how products are really made.',
  about: [
    'Business school taught me to ask who a product is for and why anyone would pay for it. Data taught me to check the answer.',
    'Across internships and job simulations I cleaned datasets of 100,000 rows and more, built Power BI dashboards for teams, and modelled what drives customers and employees.',
    'Now I build products too: Shopify apps, a document chatbot, customer analytics and AI search, each one started with a problem I could see from where I stand.',
  ],
  email: 'antrabarbariya@gmail.com',
  /** Profile links shown in the contact section. */
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/antra-barbariya-660a02304/' },
    { label: 'GitHub', href: 'https://github.com/antrabarbariya2004' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/antra_barbariya/' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/antrabarbariya' },
  ] as Link[],
} as const
