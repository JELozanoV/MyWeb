import type { StrengthsContent } from '../types'

// What I bring to a team: written for recruiters and companies, not clients
export const strengths: StrengthsContent = {
  title: 'What I bring to a team',
  description: 'I can take a feature end to end: model the data, build the API and ship the interface, with tests and an eye on performance.',
  ctaTitle: 'Looking for someone to join your team?',
  ctaText: "Tell me about the role and let's talk.",
  cta: "Let's talk",
  items: [
    {
      icon: 'web',
      title: 'Product frontend',
      description: 'React and Next.js interfaces with TypeScript that are accessible, fast and easy for the team to maintain.',
      features: [
        'Reusable, typed components',
        'Layouts that adapt to mobile and desktop',
        'Accessibility'
      ]
    },
    {
      icon: 'api',
      title: 'Backend & data',
      description: 'APIs with Node.js and Express or Python and FastAPI, on top of PostgreSQL or MongoDB.',
      features: [
        'Database modeling',
        'Authentication, roles and permissions',
        'Third-party service integrations'
      ]
    },
    {
      icon: 'ai',
      title: 'Applied AI',
      description: 'Features powered by OpenAI, Gemini or Claude models inside the product, connected to real data.',
      features: [
        'Assistants with business context',
        'Recommendations for teams',
        'Automation of repetitive tasks'
      ]
    },
    {
      icon: 'speed',
      title: 'Quality & performance',
      description: 'Automated tests and improvements on code that is already in production.',
      features: [
        'Business-rule and real-browser tests',
        'Load speed and Core Web Vitals',
        'Dependency upgrades and migrations'
      ]
    }
  ]
}
