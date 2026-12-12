import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'vettly',
    name: 'Vettly',
    kind: 'Interview prep app',
    summary: 'A personal toolkit that turns a job description into a focused interview plan.',
    story: [
      'Preparing for product manager interviews meant juggling notes, stories and job descriptions across too many places. Vettly puts them in one workspace.',
      'You add the target role, company and job description, and keep your skills, projects, experience, STAR stories and a question bank next to it, ready to practise against.',
    ],
    highlights: [
      'Target job description section with role, company and JD',
      'Toolbelt for skills, projects, experience and STAR stories',
      'Question and answer bank for practice',
    ],
    stack: ['Web app', 'AI-assisted build', 'Product design'],
    accent: 'yellow',
  },
  {
    slug: 'radar',
    name: 'RADAR',
    kind: 'Job intelligence app',
    summary: 'A live job search tool that scans openings so the right ones find you first.',
    story: [
      'Job hunting rewards whoever sees a good opening first. RADAR is a live job search and job intelligence app built to do the watching.',
      'It runs live on Vercel, and I build, deploy and test it myself.',
    ],
    highlights: [
      'Live job search and job intelligence',
      'Deployed and running on Vercel',
      'Built and tested end to end',
    ],
    stack: ['Web app', 'Vercel', 'Job data'],
    accent: 'red',
  },
  {
    slug: 'foodcart',
    name: 'FoodCart 2.0',
    kind: 'Campus food platform',
    summary: 'Pre-order from class, pick up on time: a smarter way through campus canteen queues.',
    story: [
      'Our Project Expo team set out to fix the lunch rush at Chandigarh University canteens. Students order from class, get a token number and a pickup slot, and skip the queue.',
      'An existing app already did the basics, so we studied its limits and ran a student survey to find what was missing. I led the technical part of our presentation to the panel.',
    ],
    highlights: [
      'Pickup slots, live crowd and inventory, budget mode, group ordering',
      'Problem validated with a student survey',
      'Free for students, with a small commission from vendors',
    ],
    stack: ['Product strategy', 'User research', 'Web platform'],
    accent: 'green',
  },
  {
    slug: 'echosoul',
    name: 'EchoSoul',
    kind: 'AI voice conversion',
    summary: 'Swap the singer on any song for a voice you choose or upload.',
    story: [
      'EchoSoul replaces the vocals on a song with another voice. You start from a YouTube link, an audio file or just the lyrics, then pick or upload the voice you want.',
      'I am building it with Claude Code, and the name is my own.',
    ],
    highlights: [
      'Input from a YouTube link, audio file or lyrics',
      'Choose a voice or upload your own',
      'Built with Claude Code',
    ],
    stack: ['AI audio', 'Voice conversion', 'Web app'],
    accent: 'blue',
  },
  {
    slug: 'another-dev',
    name: 'Another Dev',
    kind: 'Shopify apps',
    summary: 'Two Shopify apps for merchants: shoppable video and AI store search.',
    story: [
      'Under the Another Dev name I make apps for Shopify merchants: AnotherDev Shoppable Video and Cloud Search AI.',
      'Shoppable Video runs on its own backend on Railway, which taught me what it takes to host an app that stores depend on.',
    ],
    highlights: [
      'AnotherDev Shoppable Video',
      'Cloud Search AI for store search',
      'Backend hosted on Railway',
    ],
    stack: ['Shopify', 'E-commerce', 'AI search'],
    accent: 'yellow',
  },
  {
    slug: 'rag-assistant',
    name: 'Document Intelligence',
    kind: 'RAG chatbot',
    summary: 'Ask questions of your own PDFs and notes, answered by a model running locally.',
    story: [
      'For my Prompt Engineering major assignment I built a document chatbot that answers from the files you give it, not from the open internet.',
      'Upload a PDF or text file and it finds the relevant passages and answers with a local model, so nothing leaves your machine.',
    ],
    highlights: [
      'PDF and TXT upload',
      'Retrieval with FAISS and Sentence Transformers',
      'Local model through Ollama, Streamlit interface',
    ],
    stack: ['Python', 'RAG', 'Ollama', 'Streamlit'],
    accent: 'red',
  },
  {
    slug: 'rfm-segmentation',
    name: 'RFM Segmentation',
    kind: 'Customer analytics',
    summary:
      'Grouping customers by how recently, how often and how much they buy, then what to sell them next.',
    story: [
      'A team project for my MBA Python course: a customer segmentation and cross-sell system built on the RFM model.',
      'Customers are scored on recency, frequency and monetary value, grouped into segments, and matched with cross-sell ideas a marketing team can act on.',
    ],
    highlights: [
      'Recency, frequency and monetary scoring',
      'Segments a marketing team can act on',
      'Cross-sell suggestions per segment',
    ],
    stack: ['Python', 'Pandas', 'Analytics'],
    accent: 'green',
  },
  {
    slug: 'ai-search',
    name: 'AI Search Summarizer',
    kind: 'Search tool',
    summary: 'Type a question, get the sources and a clear summary of what they say.',
    story: [
      'A practical build that takes a search query, gathers web results, lists the sources and writes a short summary with a language model.',
      'It shows the links next to the summary, so every answer can be checked.',
    ],
    highlights: [
      'Web results for any query',
      'Source links kept visible',
      'LLM summary of the findings',
    ],
    stack: ['LLM', 'Search', 'Python'],
    accent: 'blue',
  },
]
