import type { Article, CategoryName } from './types';
import { Cpu, Trophy, Globe, Briefcase, type LucideIcon } from 'lucide-react';

export const categories: { name: CategoryName; icon: LucideIcon }[] = [
  { name: 'Technology', icon: Cpu },
  { name: 'Sports', icon: Trophy },
  { name: 'World News', icon: Globe },
  { name: 'Business', icon: Briefcase },
];

export const allArticles: Article[] = [
  {
    id: 'tech-1',
    title: 'The Quantum Leap in Computing: Are We There Yet?',
    category: 'Technology',
    author: 'Dr. Evelyn Reed',
    publicationDate: 'October 26, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'quantum computer',
    content:
      "Quantum computing promises to revolutionize industries from medicine to finance, but the path to a fully-functional quantum computer is fraught with challenges. Researchers at QuantumLeap Inc. have recently published a paper detailing a new method for maintaining qubit stability, a major hurdle in the field. Their approach, using a novel form of cryogenic cooling and magnetic field suspension, has shown a 300% increase in coherence times.\nWhile this is a significant step forward, experts caution that we are still years, if not decades, away from widespread quantum supremacy. The complexity of building and programming these machines remains immense. However, this breakthrough could accelerate the development of specialized quantum processors for specific tasks, such as drug discovery and complex material simulation, long before a universal quantum computer becomes a reality.",
  },
  {
    id: 'sports-1',
    title: 'Underdogs Triumph in a Stunning Championship Final',
    category: 'Sports',
    author: 'Jack Ripley',
    publicationDate: 'October 25, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'stadium celebration',
    content:
      "In a final for the ages, the Northwood Foxes have defeated the reigning champions, the Southpine Giants, in a nail-biting 2-1 victory. The Foxes, who started the season at the bottom of the league, completed a fairytale run that has captivated the nation. The winning goal came in the 92nd minute from rookie striker Leo Martinez, his first of the entire tournament.\nAnalysts are calling it one of the greatest upsets in the history of the sport. Coach Amanda Sterling's unconventional tactics and the team's unwavering spirit have been credited for their incredible success. The victory parade is scheduled for Wednesday, with tens of thousands of fans expected to line the streets to celebrate their heroes.",
  },
  {
    id: 'world-1',
    title: 'Global Leaders Convene for Landmark Climate Summit',
    category: 'World News',
    author: 'Maria Garcia',
    publicationDate: 'October 24, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'global summit',
    content:
      "Leaders from 195 nations have gathered in Geneva for a critical climate summit aimed at forging a new, more aggressive agreement to combat global warming. The summit's primary goal is to secure commitments that go beyond the Paris Agreement, with a focus on phasing out fossil fuels and investing heavily in renewable energy infrastructure.\nOpening speeches highlighted the urgency of the situation, with recent reports from the International Climate Panel painting a dire picture of the planet's future. Tensions are expected to be high as developing nations push for more financial support from the developed world to transition to greener economies. The outcome of this two-week summit could determine the course of climate action for the next decade.",
  },
  {
    id: 'business-1',
    title: 'AI-Powered Logistics Set to Disrupt Global Supply Chains',
    category: 'Business',
    author: 'Samuel Chen',
    publicationDate: 'October 23, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'shipping containers',
    content:
      "LogiCorp, a Silicon Valley startup, has unveiled a new AI platform that it claims will drastically reduce inefficiencies in global supply chains. The platform, named 'Synapse', uses machine learning to predict demand, optimize shipping routes, and manage warehouse inventory in real-time. Early adopters have reported up to a 40% reduction in shipping costs and a 25% decrease in delivery times.\nThis disruption comes at a time when global supply chains are still recovering from the pandemic's impact. While some experts praise the innovation, others raise concerns about the potential for job displacement in the logistics sector. LogiCorp insists that Synapse is designed to augment human workers, not replace them, by automating repetitive tasks and providing data-driven insights.",
  },
  {
    id: 'tech-2',
    title: 'The Ethical Dilemma of Facial Recognition in Public Spaces',
    category: 'Technology',
    author: 'Aisha Khan',
    publicationDate: 'October 22, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'facial recognition',
    content:
      "As facial recognition technology becomes more prevalent, cities around the world are grappling with the ethical implications of its use in public spaces. Proponents argue it's a powerful tool for law enforcement and public safety, capable of identifying criminals and finding missing persons. However, privacy advocates and civil liberties groups warn of its potential for mass surveillance and misuse, leading to a 'chilling effect' on free speech and assembly.\nSeveral cities have already banned or restricted its use by police departments, while others are pushing forward with implementation. The debate raises fundamental questions about the balance between security and privacy in the digital age, with no easy answers in sight. The legal frameworks governing this technology are struggling to keep pace with its rapid advancement.",
  },
  {
    id: 'sports-2',
    title: 'The Rise of E-Sports: From Niche Hobby to Mainstream Spectacle',
    category: 'Sports',
    author: 'Kenji Tanaka',
    publicationDate: 'October 21, 2023',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'esports arena',
    content:
      "E-sports have exploded in popularity over the past decade, with prize pools rivaling those of traditional sports and stadiums packed with cheering fans. What was once a niche hobby is now a multi-billion dollar industry. The competitive gaming scene for titles like 'Valorant' and 'League of Legends' attracts millions of viewers online, creating a new generation of celebrity athletes.\nUniversities are now offering e-sports scholarships, and major brands are pouring sponsorship money into teams and tournaments. This rapid growth has also brought challenges, including player burnout, the need for standardized regulations, and debates over whether competitive gaming should be considered a 'real' sport. Regardless, the momentum of e-sports is undeniable, and its influence on entertainment and culture continues to grow.",
  },
];
