import { KnowledgeLanding } from './KnowledgePages';
import { knowledgeMetadata } from './knowledge-seo';

export const metadata = knowledgeMetadata('pl');
export default function Page() { return <KnowledgeLanding locale="pl" />; }
