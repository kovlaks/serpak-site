import { AssistancePage } from "../../pl/asystent-najmu/AssistancePage";
import { createAssistanceMetadata } from "../../pl/asystent-najmu/assistance-seo";

export const metadata = createAssistanceMetadata("ru");

export default function Page() {
  return <AssistancePage locale="ru" />;
}
