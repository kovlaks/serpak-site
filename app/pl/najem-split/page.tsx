import { SplitPage } from "./SplitPage";
import { createSplitMetadata } from "./split-seo";

export const metadata = createSplitMetadata("pl");

export default function Page() {
  return <SplitPage locale="pl" />;
}
