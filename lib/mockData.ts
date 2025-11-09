import { ResearchReport, ResearchJob } from './types';

export const MOCK_REPORT: ResearchReport = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  job_id: '550e8400-e29b-41d4-a716-446655440000',
  market_overview: {
    size: '$12.4B in 2024',
    growth_rate: '15% CAGR (2024-2029)',
    summary: 'The healthcare technology market is experiencing unprecedented growth driven by digital transformation initiatives, increased demand for telehealth solutions, and regulatory push for interoperability. Major drivers include aging populations in developed markets, rising chronic disease prevalence, government incentives for EMR adoption, and the acceleration of digital health adoption post-pandemic. The market shows strong fundamentals with consistent year-over-year growth and increasing venture capital investment in healthtech startups.'
  },
  competitors: [
    {
      name: 'Epic Systems',
      estimated_revenue: '$4.2B (2023)',
      strengths: [
        'Market leader in EHR systems with 31% market share',
        'Strong relationships with major hospital systems and academic medical centers',
        'Comprehensive integrated product suite covering entire care continuum',
        'High customer retention rate (95%+) due to switching costs'
      ],
      weaknesses: [
        'High implementation costs ($500M+ for large health systems)',
        'Steep learning curve for clinical users, impacting productivity',
        'Limited interoperability with competitor systems despite standards',
        'Primarily focused on large enterprises, underserving small practices'
      ]
    },
    {
      name: 'Cerner (Oracle Health)',
      estimated_revenue: '$5.5B (2023)',
      strengths: [
        'Oracle backing provides massive financial resources and cloud infrastructure',
        'Global presence with installations in 25+ countries',
        'Strong government and VA contracts worth billions',
        'Advanced data analytics capabilities through Oracle integration'
      ],
      weaknesses: [
        'Integration challenges following Oracle acquisition causing customer uncertainty',
        'Customer satisfaction scores below industry average (72/100)',
        'Legacy system modernization still ongoing, creating technical debt',
        'Sales team turnover impacting customer relationships'
      ]
    },
    {
      name: 'Meditech',
      estimated_revenue: '$850M (2023)',
      strengths: [
        'Strong presence in community hospitals and rural healthcare',
        'Lower total cost of ownership compared to Epic/Cerner',
        'Cloud-based Expanse platform gaining market traction',
        'Excellent customer support reputation'
      ],
      weaknesses: [
        'Perceived as legacy vendor by larger health systems',
        'Limited resources for R&D compared to larger competitors',
        'Smaller partner ecosystem for integrations',
        'Less advanced AI/ML capabilities'
      ]
    },
    {
      name: 'Athenahealth',
      estimated_revenue: '$1.7B (2023)',
      strengths: [
        'Cloud-native platform with regular updates and improvements',
        'Strong focus on ambulatory care and physician practices',
        'Revenue cycle management expertise with 97% clean claims rate',
        'Network-enabled platform facilitates data exchange'
      ],
      weaknesses: [
        'Limited inpatient/hospital functionality compared to Epic/Cerner',
        'Private equity ownership creating strategic uncertainty',
        'Higher pricing than some competitors in ambulatory space',
        'Customer service quality concerns during growth phase'
      ]
    },
    {
      name: 'Veeva Systems',
      estimated_revenue: '$2.2B (2023)',
      strengths: [
        'Dominant position in life sciences vertical (pharma/biotech)',
        'Purpose-built solutions for clinical trials and regulatory compliance',
        'Strong Salesforce partnership and technology foundation',
        'Recurring revenue model with 95%+ retention'
      ],
      weaknesses: [
        'Narrow focus on life sciences limits addressable market',
        'High dependence on Salesforce platform creates vendor risk',
        'Premium pricing limits adoption by smaller organizations',
        'Limited presence in provider-side healthcare IT'
      ]
    }
  ],
  opportunities: [
    'Growing telehealth market now valued at $85B, with 76% of consumers willing to use virtual care',
    'AI-powered diagnostic tools market growing at 25% CAGR, with early movers capturing significant market share',
    'Small-to-medium medical practices (65% of market) underserved by major vendors due to cost/complexity',
    'Interoperability mandates (21st Century Cures Act) creating demand for integration solutions',
    'Patient engagement and remote monitoring devices creating new data streams requiring management platforms',
    'Value-based care models driving demand for analytics and population health management tools',
    'Mental health and behavioral health segments experiencing explosive growth (40% increase in demand)',
    'Healthcare cybersecurity solutions needed as attacks increase 45% year-over-year'
  ],
  challenges: [
    'Extensive regulatory requirements (HIPAA, FDA Class II/III for medical devices) add 12-18 months to market entry',
    'Long sales cycles typical in healthcare (12-24 months for enterprise deals) strain cash flow',
    'High customer acquisition costs ($50K-$200K per customer) require significant capital',
    'Data security and privacy concerns paramount - single breach can destroy company reputation',
    'Integration with legacy systems technically complex and resource-intensive',
    'Reimbursement uncertainties for novel technologies create adoption barriers',
    'Provider burnout and resistance to new technology requiring significant change management',
    'Intense competition from well-funded incumbents with existing relationships'
  ],
  recommendation: {
    decision: 'enter',
    reasoning: 'The healthcare technology market presents compelling opportunities despite significant challenges. Market fundamentals are strong with consistent 15% growth, regulatory tailwinds from interoperability mandates, and clear gaps in serving small-to-medium practices. The shift toward value-based care and digital health creates favorable conditions for innovative entrants. However, success requires focusing on underserved segments, building strong regulatory compliance from day one, and securing sufficient capital for the long sales cycles.',
    confidence: 'high'
  },
  persona: 'executive',
  sections: [
    {
      id: 'executive-snapshot',
      title: 'Executive Snapshot',
      subtitle: 'Key signals for leadership decisions',
      layout: 'stats',
      items: [
        { label: 'Total Addressable Market', value: '$12.4B (2024)', description: 'Healthcare technology' },
        { label: 'Growth velocity', value: '15% CAGR', description: '2024 → 2029' },
        { label: 'Recommendation confidence', value: 'High', detail: 'Based on 120+ signals' }
      ]
    },
    {
      id: 'storyline',
      title: 'Narrative Highlights',
      layout: 'rich_text',
      items: [
        {
          description:
            'Healthtech spending is rising as providers modernize infrastructure, embrace telehealth, and respond to interoperability mandates. Incumbents focus on large systems, leaving mid-market clinics under-served. AI-enabled clinical decision support and revenue cycle automation are the fastest-growing subsegments.'
        }
      ]
    },
    {
      id: 'top-competitors',
      title: 'Competitor Snapshot',
      subtitle: 'Stack-ranked by market momentum',
      layout: 'cards',
      items: [
        {
          label: 'Epic Systems',
          value: '$4.2B revenue',
          description: 'Dominant EHR share, deeply embedded workflows.',
          detail: 'Weakness: costly rollouts & limited SMB focus.'
        },
        {
          label: 'Cerner (Oracle Health)',
          value: '$5.5B revenue',
          description: 'Oracle cloud leverage + global footprint.',
          detail: 'Weakness: integration pains post-acquisition.'
        },
        {
          label: 'Meditech',
          value: '$850M revenue',
          description: 'Strong rural/community presence at lower cost.',
          detail: 'Weakness: legacy perception with limited AI roadmap.'
        }
      ]
    },
    {
      id: 'student-notes',
      title: 'If you’re studying the space…',
      subtitle: 'Key ideas for essays or presentations',
      layout: 'bullets',
      persona: 'student',
      items: [
        { description: 'Digital health adoption accelerated after the pandemic because reimbursement barriers fell.' },
        { description: 'Interoperability mandates (21st Century Cures Act) now drive vendor roadmaps.' },
        { description: 'Telehealth and remote monitoring created new data streams that legacy vendors struggle to serve.' }
      ]
    }
  ],
  created_at: new Date().toISOString()
};

export const MOCK_JOB_COMPLETED: ResearchJob = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  query: 'Should we target the healthcare technology vertical?',
  status: 'completed',
  progress: 100,
  created_at: new Date(Date.now() - 120000).toISOString(),
  completed_at: new Date().toISOString()
};

export const MOCK_JOB_IN_PROGRESS: ResearchJob = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  query: 'Fintech market analysis',
  status: 'analyzing_competitors',
  progress: 45,
  created_at: new Date(Date.now() - 30000).toISOString()
};

export const MOCK_HISTORY: ResearchJob[] = [
  MOCK_JOB_COMPLETED,
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    query: 'E-commerce platform market research',
    status: 'completed',
    progress: 100,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    completed_at: new Date(Date.now() - 86340000).toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    query: 'AI SaaS tools competitive analysis',
    status: 'completed',
    progress: 100,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    completed_at: new Date(Date.now() - 172740000).toISOString()
  }
];
