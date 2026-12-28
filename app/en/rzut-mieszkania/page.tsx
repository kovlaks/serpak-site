import { FloorPlanPage } from "../../pl/rzut-mieszkania/FloorPlanPage";
import { createFloorPlanMetadata } from "../../pl/rzut-mieszkania/floor-plan-seo";

export const metadata = createFloorPlanMetadata("en");

export default function Page() {
  return <FloorPlanPage locale="en" />;
}
