import { Experience } from '@/types';

const experienceData: Experience[] = [
  {
    id: 1,
    company: 'THOUGHTWORKS',
    position: 'Senior Consultant',
    duration: 'Jun 2025 - Present | Chennai, India',
    achievements: [
      'Core team member on a bilingual GenAI banking assistant on WhatsApp and web, serving 1.2M customers',
      'Feature owner for shared platform features in a 29-member Agile/Scrum team, contributing to the in-house LangGraph workflow engine',
      'Own intent classification for the assistant, along with its monitoring, evaluation and release process'
    ],
    techStack: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'LangGraph', icon: 'langchain', custom: true },
      { name: 'CrewAI', icon: 'openai', custom: true },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Kafka', icon: 'apachekafka' }
    ]
  },
  {
    id: 2,
    company: 'ROANUZ',
    position: 'Tech Lead',
    duration: 'Dec 2021 - May 2025 | Chennai, India',
    achievements: [
      'Led a team of 5 engineers building scalable Python-based sports data management and analytics platforms',
      'Led the team that built a real-time collaborative sports editing platform using WebSockets, improving team productivity and data accuracy',
      'Designed AWS infrastructure for high availability',
      'Implemented Docker and AWS ECS containerization with zero-downtime canary deployments, speeding up deployments',
      'Led AWS cost optimization, cutting AWS spend 50% ($18K to $9K/month)'
    ],
    techStack: [
      { name: 'ECS', icon: 'ecs', custom: true },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'Aiohttp', icon: 'aiohttp', custom: true },
      { name: 'Docker', icon: 'docker' },
      { name: 'Lambda', icon: 'lambda', custom: true }
    ]
  },
  {
    id: 3,
    company: 'ROANUZ',
    position: 'Software Engineer',
    duration: 'May 2019 - Dec 2021 | Chennai, India',
    achievements: [
      'Developed and optimized REST APIs for sports analytics platforms handling 50,000 requests/hour at average load',
      'Set up AWS infrastructure for cricket and football data, designed to scale from day one',
      'Improved IT Operations Support with workload tracking, leading to a dedicated IT Ops team',
      'Recognized as Standout Performer for 2021'
    ],
    techStack: [
      { name: 'EC2', icon: 'ec2', custom: true },
      { name: 'Flask', icon: 'flask' },
      { name: 'Cassandra', icon: 'cassandra', custom: true },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Linux', icon: 'linux', custom: true }
    ]
  },
  {
    id: 4,
    company: 'AMAZON',
    position: 'ML Data Associate',
    duration: 'Nov 2016 - May 2019 | Chennai, India',
    achievements: [
      'Performed root cause analysis on data workflow bottlenecks',
      'Created automation tools, speeding up delivery',
      'Improved quality trends from 88% to 92%',
      'Received the Extra Mile Award for process improvement'
    ],
    techStack: [
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'javascript', custom: true },
      { name: 'Python', icon: 'python' },
      { name: 'Flask', icon: 'flask' },
      { name: 'SQLite', icon: 'sqlite', custom: true }
    ]
  }
];

export default experienceData;