import { SplitPage } from "../../pl/najem-split/SplitPage";
import { createSplitMetadata } from "../../pl/najem-split/split-seo";

export const metadata = createSplitMetadata("ru");

export default function Page() {
  return <SplitPage locale="ru" />;
}
