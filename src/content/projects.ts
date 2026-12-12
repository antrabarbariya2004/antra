import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'hr-retention',
    name: 'HR Analytics and Retention',
    kind: 'People analytics',
    summary:
      'What makes employees stay, tested on data for 500+ people and shown on one dashboard.',
    story: [
      'I analysed engagement and retention data for more than 500 employees to find out where people start to drift away.',
      'Hypothesis testing showed a 15% drop in engagement in one group, and a Power BI KPI dashboard turned the findings into something HR could check every week.',
    ],
    highlights: [
      'Engagement and attrition data for 500+ employees',
      'Hypothesis testing found a 15% engagement drop',
      'KPI dashboard cut HR reporting time by 30%',
    ],
    stack: ['Python', 'Pandas', 'SQL', 'Excel', 'Power BI'],
    accent: 'rose',
  },
  {
    slug: 'sales-dashboard',
    name: 'Sales and Revenue',
    kind: 'Power BI dashboard',
    summary: 'An interactive view of sales and profit by region, category and month.',
    story: [
      'An interactive Power BI dashboard that tracks 657,030 in sales and 148,815 in profit across regions and product categories.',
      'It showed Technology driving about 65% of sales, the East region leading with the West close behind, the North as the place to grow, and a February dip that recovered steadily through June.',
    ],
    highlights: [
      'KPI cards for total sales and profit',
      'Monthly trend, category and region views',
      'Region and category filters with a product table',
    ],
    stack: ['Power BI', 'DAX', 'Data modelling'],
    accent: 'sky',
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
    accent: 'butter',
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
    accent: 'rose',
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
    accent: 'sage',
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
    accent: 'sky',
  },
  {
    slug: 'coffee-sales',
    name: 'Coffee Sales',
    kind: 'Power BI dashboard',
    summary: 'Which coffees sell, when in the day, and how much each order is worth.',
    story: [
      'A Power BI dashboard for a coffee shop that brings about 282K in sales and 1.7K orders into one view, with KPI cards, slicers and filters.',
      'It ranks six drinks from espresso to cold brew, follows the monthly trend to show peak and slow months, and splits sales across morning, afternoon and night.',
    ],
    highlights: [
      'Total sales, orders and average order value',
      'Product and category performance',
      'Monthly trend and time-of-day split',
    ],
    stack: ['Power BI', 'DAX', 'Power Query'],
    accent: 'butter',
  },
]
