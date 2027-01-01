import { KnowledgeLanding } from '../../pl/wiedza/KnowledgePages';
import { knowledgeMetadata } from '../../pl/wiedza/knowledge-seo';

export const metadata = knowledgeMetadata('en');
export default function Page() { return <KnowledgeLanding locale="en" />; }
