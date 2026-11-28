import { Bot, Cloud, Code, Database, Users } from 'lucide-react';
import { Skill } from '@/types';

const skillsData: Skill[] = [
  {
    id: 1,
    icon: Bot,
    title: 'Agentic AI',
    description: 'I contribute to AI chatbots and agentic systems built with LangGraph, CrewAI, and FastAPI, including one in production for an enterprise client. From prompt design to agent orchestration, not just demos.',
    metric: '1.2M',
    metricLabel: 'customers served by the assistant I contribute to'
  },
  {
    id: 2,
    icon: Cloud,
    brandIcon: 'aws',
    title: 'AWS Cloud Architecture',
    description: 'I design infrastructures that scale and bills that shrink. I led a cut in monthly AWS spend from $18K to $9K while running EC2, S3, Lambda, and ECS workloads with zero-downtime deployments.',
    metric: '50%',
    metricLabel: 'AWS spend reduction'
  },
  {
    id: 3,
    icon: Code,
    brandIcon: 'python',
    title: 'Python Development',
    description: 'I build high-performance REST and GraphQL APIs with Flask, Aiohttp, and Ariadne. The CricketAPI systems I contributed to handle 50,000 requests an hour at average load.',
    metric: '4B+',
    metricLabel: 'API requests on platforms I contributed to'
  },
  {
    id: 4,
    icon: Database,
    title: 'Database & Data Management',
    description: 'I engineer storage that survives scale: Cassandra, DynamoDB, Redshift, MySQL, and Athena. I contributed to the pipelines and storage behind 13 years of ball-by-ball cricket match data.',
    metric: '13 yrs',
    metricLabel: 'of match data on the platform I worked on'
  },
  {
    id: 5,
    icon: Users,
    title: 'Development Leadership',
    description: 'I care about growing engineers, not just codebases. I led and mentored a team of 5 through code reviews and day-to-day technical guidance.',
    metric: '5',
    metricLabel: 'engineers led and mentored'
  }
];

export default skillsData;
