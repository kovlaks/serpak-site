import { FloorPlanPage } from "./FloorPlanPage";
import { createFloorPlanMetadata } from "./floor-plan-seo";

export const metadata = createFloorPlanMetadata("pl");

export default function Page() {
  return <FloorPlanPage locale="pl" />;
}
