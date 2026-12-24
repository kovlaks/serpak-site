import { AssistancePage } from "./AssistancePage";
import { createAssistanceMetadata } from "./assistance-seo";

export const metadata = createAssistanceMetadata("pl");

export default function Page() {
  return <AssistancePage locale="pl" />;
}
