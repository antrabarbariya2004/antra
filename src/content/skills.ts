import type { SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Product',
    accent: 'red',
    items: [
      'Product thinking',
      'User research',
      'Surveys',
      'Market impact',
      'Business models',
      'Case studies',
      'Pitching to panels',
    ],
  },
  {
    title: 'Data',
    accent: 'blue',
    items: ['Python', 'Pandas', 'SQL', 'Statistics', 'Business analytics', 'RFM segmentation'],
  },
  {
    title: 'Building',
    accent: 'green',
    items: [
      'Web apps',
      'LLM and RAG apps',
      'Claude Code',
      'Streamlit',
      'Shopify apps',
      'Vercel',
      'APIs',
    ],
  },
]
