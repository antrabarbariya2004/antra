import type { Link } from './types'

export const profile = {
  firstName: 'Antra',
  lastName: 'Kumari',
  role: 'MBA student and product builder',
  location: 'Chandigarh, India',
  headline: 'I build the products I want to manage.',
  intro:
    'MBA student at Chandigarh University, heading for product management. I came from a management background with no coding experience, so I started building my own apps to learn how products are really made.',
  about: [
    'Business school taught me to ask who a product is for and why anyone would pay for it. Building taught me what it takes to ship one.',
    'So I do both. I research the problem, talk to the people who have it, and then build a working version myself, with modern AI tools as my engineering team.',
    'Interview prep, job search, campus food queues, AI music: each project started with a problem I could see from where I stand.',
  ],
  email: 'antrabarbariya@gmail.com',
  /** Profile links shown in the contact section, such as GitHub or LinkedIn. */
  socials: [] as Link[],
} as const
