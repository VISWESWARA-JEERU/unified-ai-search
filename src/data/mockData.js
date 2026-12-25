import { isIntegrationAvailable } from '../utils/integrationStatus'

const HOUR = 60 * 60 * 1000

export const PROMPTS = [
  {
    id: 'hr-policies',
    text: "Find our company's HR policies.",
    icon: 'file',
    agent: 'internal',
  },
  {
    id: 'client-email',
    text: 'Search emails related to a client.',
    icon: 'mail',
    agent: 'internal',
  },
  {
    id: 'hr-trends',
    text: 'Find the latest HR trends in the IT industry.',
    icon: 'globe',
    agent: 'external',
  },
  {
    id: 'compare',
    text: 'Compare our internal policies with industry standards.',
    icon: 'compare',
    agent: 'external',
  },
]

export const AGENTS = [
  {
    id: 'internal',
    name: 'Internal Search Agent',
    description: 'Search authorized company information.',
    icon: 'database',
  },
  {
    id: 'external',
    name: 'External Search Agent',
    description: 'Search public and third-party information.',
    icon: 'globe',
  },
]

export const INTEGRATIONS = [
  {
    id: 'gmail',
    name: 'Gmail',
    group: 'internal',
    description: 'Search authorized company mailboxes.',
    connected: true,
    docType: 'Email',
    status: 'demo_connected',
  },
  {
    id: 'outlook',
    name: 'Outlook',
    group: 'internal',
    description: 'Search Exchange and Outlook mail you can access.',
    connected: true,
    docType: 'Email',
    status: 'demo_connected',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    group: 'internal',
    description: 'Query approved application databases.',
    connected: true,
    docType: 'Database',
    status: 'demo_connected',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    group: 'internal',
    description: 'Query legacy operational databases.',
    connected: false,
    docType: 'Database',
    status: 'not_configured',
  },
  {
    id: 'google_drive',
    name: 'Google Drive',
    group: 'internal',
    description: 'Search shared drives and working files.',
    connected: true,
    docType: 'File',
    status: 'demo_connected',
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    group: 'internal',
    description: 'Search files stored in OneDrive.',
    connected: false,
    docType: 'File',
    status: 'not_configured',
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    group: 'internal',
    description: 'Search team sites and document libraries.',
    connected: true,
    docType: 'Site',
    status: 'demo_connected',
  },
  {
    id: 'internal_documents',
    name: 'Internal Documents',
    group: 'internal',
    description: 'Search the controlled document library.',
    connected: true,
    docType: 'Document',
    status: 'demo_connected',
  },
  {
    id: 'web_search',
    name: 'Web Search',
    group: 'external',
    description: 'Search public web results.',
    connected: true,
    docType: 'Web',
    status: 'demo_connected',
  },
  {
    id: 'external_apis',
    name: 'External APIs',
    group: 'external',
    description: 'Call approved third-party data APIs.',
    connected: true,
    docType: 'API',
    status: 'demo_connected',
  },
  {
    id: 'public_datasets',
    name: 'Public Datasets',
    group: 'external',
    description: 'Search published datasets and tables.',
    connected: false,
    docType: 'Dataset',
    status: 'not_configured',
  },
  {
    id: 'research_sources',
    name: 'Research Sources',
    group: 'external',
    description: 'Search public research briefs and reports.',
    connected: true,
    docType: 'Research',
    status: 'demo_connected',
  },
]

const SOURCE_TITLES = {
  gmail: 'Sample thread — client follow-up',
  outlook: 'Sample thread — shared mailbox',
  postgresql: 'Sample record — directory extract',
  mysql: 'Sample record — legacy export',
  google_drive: 'Sample file — shared working notes',
  onedrive: 'Sample file — synced folder',
  sharepoint: 'Sample page — team site library',
  internal_documents: 'Sample document — controlled library',
  web_search: 'Sample page — public web result',
  external_apis: 'Sample payload — external API',
  public_datasets: 'Sample table — public dataset',
  research_sources: 'Sample brief — research source',
}

const SOURCE_DATES = {
  gmail: '11 Dec 2026',
  outlook: '9 Dec 2026',
  postgresql: '4 Dec 2026',
  mysql: '18 Nov 2026',
  google_drive: '8 Dec 2026',
  onedrive: '2 Dec 2026',
  sharepoint: '6 Dec 2026',
  internal_documents: '1 Dec 2026',
  web_search: '14 Dec 2026',
  external_apis: '13 Dec 2026',
  public_datasets: '20 Nov 2026',
  research_sources: '10 Dec 2026',
}

const DISCLAIMER =
  'Demonstration content. This is sample interface copy, not a live result from company systems or the public web.'

const INTERNAL_SIGNALS = [
  'our',
  'company',
  'internal',
  'policy',
  'policies',
  'email',
  'emails',
  'inbox',
  'client',
  'employee',
  'sharepoint',
  'drive',
  'database',
  'postgres',
]

const EXTERNAL_SIGNALS = [
  'trend',
  'trends',
  'industry',
  'public',
  'latest',
  'market',
  'standard',
  'standards',
  'research',
  'news',
  'outside',
  'compare',
  'benchmark',
  'world',
]

const MAIL_SIGNALS = ['email', 'emails', 'inbox', 'client']
const POLICY_SIGNALS = ['policy', 'policies', 'hr', 'document', 'compare']

function connectedIds(integrations) {
  return new Set(integrations.filter(isIntegrationAvailable).map((item) => item.id))
}

function mentions(text, words) {
  return words.some((word) => new RegExp(`\\b${word}\\b`).test(text))
}

function pickConnected(ids, available) {
  return ids.filter((id) => available.has(id))
}

export function defaultSourcesForAgent(agentId, query, integrations) {
  const available = connectedIds(integrations)
  const text = query.toLowerCase()

  if (agentId === 'internal') {
    if (mentions(text, MAIL_SIGNALS)) return pickConnected(['gmail', 'outlook'], available)
    if (mentions(text, POLICY_SIGNALS)) {
      return pickConnected(['internal_documents', 'sharepoint', 'google_drive'], available)
    }
    return pickConnected(['internal_documents', 'postgresql'], available)
  }

  const external = ['web_search', 'research_sources']
  if (mentions(text, ['api', 'dataset'])) external.push('external_apis')
  return pickConnected(external, available)
}

export function detectRouting(query, integrations) {
  const text = query.toLowerCase()
  const agents = []

  if (mentions(text, INTERNAL_SIGNALS)) agents.push('internal')
  if (mentions(text, EXTERNAL_SIGNALS)) agents.push('external')
  if (agents.length === 0) agents.push('external')

  const sources = agents.flatMap((agentId) => defaultSourcesForAgent(agentId, query, integrations))

  return {
    agents,
    sources: [...new Set(sources)],
  }
}

function narrativeFor(query, agentIds) {
  const text = query.toLowerCase()
  const both = agentIds.includes('internal') && agentIds.includes('external')

  if (both || text.includes('compare') || text.includes('standard')) {
    return {
      paragraphs: [
        'A comparison stays in two parts. Company material comes from the internal agent, and the industry reference comes from the external agent.',
        'The notes below show how that answer would read. They describe the layout a reviewer would see, and they do not state your actual policy rules.',
      ],
      sections: [
        {
          heading: 'How the two sides stay separate',
          body: 'Internal wording would be cited first. Public standards would follow in their own paragraph, with a short note on what a person should review. The sample does not decide whether anything is in or out of compliance.',
        },
      ],
    }
  }

  if (text.includes('email') || text.includes('client')) {
    return {
      paragraphs: [
        'A client email search would read the mailboxes you confirmed, then group threads by subject, participants, and date.',
        'The newest unresolved thread would lead the answer, with the owner of the next reply called out beside it.',
      ],
      sections: [
        {
          heading: 'Sample reading of a thread',
          body: 'The placeholder thread is a scheduling follow-up waiting on a reply. In production this sentence would quote the message and name the mailbox it came from.',
        },
      ],
    }
  }

  if (text.includes('trend') || text.includes('industry') || text.includes('latest')) {
    return {
      paragraphs: [
        'An industry question stays on public sources. Web results, research briefs, and approved APIs are labeled as outside the company.',
        'The sample keeps widely mentioned themes in view and leaves room for a person to check them before they are reused internally.',
      ],
      sections: [
        {
          heading: 'Sample industry notes',
          body: 'Public discussions of HR in technology companies often mention skills-based hiring, manager training, and flexible work. Treat that list as placeholder commentary, not a researched finding.',
        },
      ],
    }
  }

  return {
    paragraphs: [
      'An internal question would lead with the governing document from the sources you confirmed, then the team that owns updates.',
      'Supporting points would follow in plain language. Each point would carry a citation back to the library, site, or file it came from.',
    ],
    sections: [
      {
        heading: 'Sample policy summary',
        body: 'The governing sample document would be cited first, with its effective date. Specific rules are not invented in this demonstration.',
      },
    ],
  }
}

function findingsFor(agentIds) {
  const findings = []
  if (agentIds.includes('internal')) {
    findings.push(
      'Sample finding: authorized company sources are kept separate from public material.',
    )
    findings.push(
      'Sample finding: a reviewer would open the cited document before relying on the summary.',
    )
  }
  if (agentIds.includes('external')) {
    findings.push(
      'Sample finding: public sources are labeled as external and are not mixed into company records.',
    )
  }
  findings.push('Sample finding: nothing on this screen was retrieved from a live system.')
  return findings
}

export function buildDemoResponse(query, agentIds, sourceIds) {
  const selected = sourceIds
    .map((id) => INTEGRATIONS.find((item) => item.id === id))
    .filter(Boolean)
  const narrative = narrativeFor(query, agentIds)

  return {
    disclaimer: DISCLAIMER,
    paragraphs: narrative.paragraphs,
    sections: narrative.sections,
    findings: findingsFor(agentIds),
    references: selected.map((source, index) => ({
      id: `${source.id}-${index}`,
      sourceId: source.id,
      title: SOURCE_TITLES[source.id] || `Sample item — ${source.name}`,
      application: source.name,
      type: source.docType,
      snippet: `Sample snippet for “${query}”. A live passage from ${source.name} would appear here.`,
      date: SOURCE_DATES[source.id] || 'Dec 2026',
      ref: index + 1,
    })),
  }
}

function seedConversation({ id, title, query, agents, sources, hoursAgo, legacy = false }) {
  return {
    id,
    title,
    updatedAt: Date.now() - hoursAgo * HOUR,
    agents,
    sources,
    legacy,
    historicalAgents: legacy ? [...agents] : undefined,
    historicalSources: legacy ? [...sources] : undefined,
    messages: [
      { id: `${id}-user`, role: 'user', content: query },
      {
        id: `${id}-assistant`,
        role: 'assistant',
        status: 'complete',
        agents,
        sources,
        response: buildDemoResponse(query, agents, sources),
        legacy,
        historicalAgents: legacy ? [...agents] : undefined,
        historicalSources: legacy ? [...sources] : undefined,
      },
    ],
  }
}

export const INITIAL_CONVERSATIONS = [
  seedConversation({
    id: 'seed-hr',
    title: "Find our company's HR policies.",
    query: "Find our company's HR policies.",
    agents: ['internal'],
    sources: ['internal_documents', 'sharepoint', 'google_drive'],
    hoursAgo: 3,
  }),
  seedConversation({
    id: 'seed-email',
    title: 'Search emails related to a client.',
    query: 'Search emails related to a client.',
    agents: ['internal'],
    sources: ['gmail', 'outlook'],
    hoursAgo: 26,
  }),
  seedConversation({
    id: 'seed-trends',
    title: 'Find the latest HR trends in the IT industry.',
    query: 'Find the latest HR trends in the IT industry.',
    agents: ['external'],
    sources: ['web_search', 'research_sources'],
    hoursAgo: 50,
  }),
  seedConversation({
    id: 'seed-compare',
    title: 'Compare our internal policies with industry standards.',
    query: 'Compare our internal policies with industry standards.',
    agents: ['internal', 'external'],
    sources: ['internal_documents', 'sharepoint', 'google_drive', 'web_search', 'research_sources'],
    hoursAgo: 80,
    legacy: true,
  }),
]

export const BASE_SEARCH_COUNT = 24

export function agentById(id) {
  return AGENTS.find((agent) => agent.id === id)
}

export function sourcesForAgent(agentId, integrations) {
  return integrations.filter((item) => item.group === agentId)
}
